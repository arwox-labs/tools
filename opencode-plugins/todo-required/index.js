import { statSync } from "node:fs"
import { isDeepStrictEqual } from "node:util"

const database = "/root/.local/share/opencode/opencode.db"
const switchFile = "/root/workspaces/tools/state/todo-required.off"
const workTools = new Set(["shell", "bash", "execute", "write", "edit", "subagent", "task"])

const instructions = {
  no_list: "create the roadmap with todowrite first",
  no_active: "mark the current item in_progress",
  dropped_item: "keep every open item; mark completed or cancelled with reason",
}
const recovery = '1. Use todowrite with an item whose status is "in_progress". ' +
  '2. If the list is missing or empty, use todowrite with a single "in_progress" item to restore it.'

function normalizeContent(content) {
  return content.trim().replace(/\s+/g, " ").toLowerCase()
}

export function decide({ tool, todos, proposed }) {
  if (tool === "todowrite" && Array.isArray(todos) && Array.isArray(proposed)) {
    const open = todos.filter((item) => {
      if (item?.status === "completed" || item?.status === "failed") return false
      return !(item?.status === "cancelled" && item.reason && (item.replacement_id || item.replacementId))
    })
    const openIds = new Set(open.map((item) => item?.id).filter((id) => id != null))
    const ids = new Set()
    const contents = new Set()
    for (const item of proposed) {
      if (item?.id != null) ids.add(item.id)
      // A proposal matched by ID cannot also stand in for a different open item.
      if (typeof item?.content === "string" && !openIds.has(item.id)) {
        contents.add(normalizeContent(item.content))
      }
    }

    const dropped = open.some((item) => {
      const hasId = item?.id != null
      if (hasId && ids.has(item.id)) return false
      if (typeof item?.content !== "string") return hasId

      const content = normalizeContent(item.content)
      if (contents.has(content)) return false
      for (const candidate of contents) {
        if (Math.min(content.length, candidate.length) >= 12 &&
            (content.includes(candidate) || candidate.includes(content))) return false
      }
      return true
    })
    return dropped ? { code: "dropped_item" } : null
  }
  if (!workTools.has(tool)) return null
  if (!Array.isArray(todos)) return { code: "no_list" }
  return todos.some((item) => item?.status === "in_progress") ? null : { code: "no_active" }
}

function isDisabled() {
  return process.env.TODO_REQUIRED_OFF === "1" || statSync(switchFile, { throwIfNoEntry: false })
}

function readParentID(DatabaseSync, sessionID) {
  const db = new DatabaseSync(database, { readOnly: true })
  try {
    return db.prepare("SELECT parent_id FROM session_v2 WHERE id = ?").get(sessionID)?.parent_id ?? null
  } finally {
    db.close()
  }
}

function readTodos(DatabaseSync, sessionID) {
  const db = new DatabaseSync(database, { readOnly: true })
  try {
    const row = db.prepare(`
      SELECT json_extract(data, '$.state.input.todos') AS todos
      FROM session_part
      WHERE session_id = ? AND type = 'tool'
        AND json_extract(data, '$.name') = 'todowrite'
        AND json_extract(data, '$.state.status') = 'completed'
      ORDER BY time_created DESC, ordinal DESC
      LIMIT 1
    `).get(sessionID)
    if (!row) return undefined

    const todos = JSON.parse(row.todos)
    if (!Array.isArray(todos)) throw new TypeError("Invalid persisted todos")
    return todos
  } finally {
    db.close()
  }
}

export function createHooks({ readParentID, readTodos }) {
  const parents = new Map()
  const cache = new Map()
  const pending = new Map()

  async function confirmedTodos(sessionID) {
    while (true) {
      if (!cache.has(sessionID)) {
        cache.set(sessionID, Promise.resolve(readTodos(sessionID)))
      }
      const current = cache.get(sessionID)
      try {
        const todos = await current
        if (cache.get(sessionID) === current) return todos
      } catch (error) {
        if (cache.get(sessionID) === current) {
          cache.delete(sessionID)
          throw error
        }
      }
    }
  }

  async function beforeExecute(input, output) {
    let denial
    try {
      const tool = input?.tool ?? input?.name
      const sessionID = input?.sessionID
      const args = output?.args ?? input?.args ?? input?.input
      if (!sessionID) return
      if (tool === "todowrite") {
        const callID = input.id ?? input.callID
        const proposed = Array.isArray(args?.todos) ? structuredClone(args.todos) : undefined
        try {
          if (proposed && !isDisabled()) {
            denial = decide({ tool, todos: await confirmedTodos(sessionID), proposed })
          }
        } catch {
          // A failed check still allows the write and its subsequent confirmation.
        }
        if (!denial) {
          if (!pending.has(sessionID)) pending.set(sessionID, new Map())
          pending.get(sessionID).set(callID, proposed)
        }
      } else if (workTools.has(tool) && !isDisabled()) {
        if (!parents.has(sessionID)) {
          // Concurrent calls share the lookup. A cached DB error keeps this session fail-open.
          parents.set(sessionID, Promise.resolve().then(() => readParentID(sessionID)))
        }
        if ((await parents.get(sessionID)) != null) return

        // A write that aborts before execute.after can still leave a pending entry.
        const todos = await (pending.has(sessionID) ? readTodos(sessionID) : confirmedTodos(sessionID))
        denial = decide({ tool, todos })
      }
    } catch {
      return
    }

    if (denial) {
      const { code } = denial
      const suffix = code === "dropped_item" ? "" : `. ${recovery}`
      throw Object.assign(new Error(`TODO-REQUIRED[DENY]: ${code}: ${instructions[code]}${suffix}`), { code })
    }
  }

  function afterExecute(input, output) {
    try {
      const tool = input?.tool ?? input?.name
      const sessionID = input?.sessionID
      if (tool !== "todowrite" || !sessionID) return

      const writes = pending.get(sessionID)
      const callID = input.id ?? input.callID
      const todos = writes?.get(callID)
      writes?.delete(callID)
      if (writes?.size === 0) pending.delete(sessionID)
      cache.delete(sessionID)
      if (todos && !input.error && !output?.error && output?.status === "completed" &&
          isDeepStrictEqual(output.todos, todos)) cache.set(sessionID, todos)
    } catch {
      return
    }
  }

  return { beforeExecute, afterExecute }
}

async function setup(ctx) {
  try {
    if (typeof ctx?.tool?.hook !== "function") return
    const { beforeExecute, afterExecute } = createHooks({
      async readParentID(sessionID) {
        const { DatabaseSync } = await import("node:sqlite")
        return readParentID(DatabaseSync, sessionID)
      },
      async readTodos(sessionID) {
        const { DatabaseSync } = await import("node:sqlite")
        return readTodos(DatabaseSync, sessionID)
      },
    })
    let active = false
    await ctx.tool.hook("execute.before", (input, output) => {
      if (active) return beforeExecute(input, output)
    })
    await ctx.tool.hook("execute.after", (input, output) => {
      if (active) return afterExecute(input, output)
    })
    active = true
  } catch {
    return
  }
}

export default { id: "todo-required", setup }
