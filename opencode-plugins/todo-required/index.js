import { execFile } from "node:child_process"
import { appendFileSync, statSync } from "node:fs"
import { isDeepStrictEqual } from "node:util"

const gatePath = "/root/workspaces/tools/bin/todo-gate"
const database = "/root/.local/share/opencode/opencode.db"
const switchFile = "/root/workspaces/tools/state/todo-required.off"
const logFile = "/root/workspaces/tools/state/todo-required.log"
const workTools = new Set(["shell", "bash", "execute", "write", "edit", "subagent", "task"])

const instructions = {
  no_list: "create the roadmap with todowrite first",
  no_active: "mark the current item in_progress",
  dropped_item: "keep every open item; mark completed or cancelled with reason",
}
const recovery = '1. Use todowrite with an item whose status is "in_progress". ' +
  '2. If the list is missing or empty, use todowrite with a single "in_progress" item to restore it.'

function enforce({ code, message }) {
  const strict = (process.env.GATES_MODE || "warn") === "strict"
  if (code === "dropped_item" || strict) {
    throw Object.assign(new Error(`TODO-REQUIRED[DENY]: ${code}: ${message}`), { code })
  }

  const warning = `TODO-REQUIRED[WARN] ${code}`
  console.error(warning)
  try {
    appendFileSync(logFile, `${new Date().toISOString()} ${warning}\n`)
  } catch {
    // A logging failure must leave tools available in warn mode.
  }
}

function gateUnavailable(reason) {
  return { code: "gate_unavailable", message: `todo-gate check skipped: ${reason}` }
}

async function checkWrite(sessionID, proposed) {
  try {
    return await new Promise((resolve, reject) => {
      const payload = JSON.stringify(proposed ?? null)
      const child = execFile(gatePath, ["--check-writes", "--session", sessionID],
        { env: process.env, timeout: 2000, killSignal: "SIGKILL" }, (error, stdout, stderr) => {
          const detail = stderr.trim() || stdout.trim()
          if (!error && (!detail || detail === "TODO-GATE: PASS reason=no_roadmap")) return resolve(null)
          if (error?.killed && error.signal === "SIGKILL") return resolve(gateUnavailable("gate_timeout"))
          if (error?.signal) return resolve(gateUnavailable(error.signal))
          if (typeof error?.code === "string") return resolve(gateUnavailable(error.code))

          const denial = /^TODO-GATE: DENY (?:id=.* status=.* )?reason=(\w+)(?: item="(?:[^"\\]|\\.)*")?$/.exec(detail)
          const code = denial?.[1]
          if (error?.code === 1 && code && code !== "db_unreadable" && code !== "source_unavailable") {
            const instruction = instructions[code]
            return resolve({ code, message: instruction ? `${instruction}\n${detail}` : detail })
          }
          const diagnostic = /^TODO-GATE: (?:ERROR|WARN) reason=(\w+)$/.exec(detail)?.[1]
          resolve(gateUnavailable(code ?? diagnostic ?? (detail ? "unrecognized_output" : "missing_output")))
        })
      child.stdin.on("error", reject)
      child.stdin.end(payload)
    })
  } catch (error) {
    return gateUnavailable(error.code ?? error.name)
  }
}

export function decide({ tool, todos }) {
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
    const tool = input?.tool ?? input?.name
    const sessionID = input?.sessionID
    if (!sessionID) return

    if (tool === "todowrite") {
      const args = output?.args ?? input?.args ?? input?.input
      const proposed = Array.isArray(args?.todos) ? structuredClone(args.todos) : undefined
      const denial = await checkWrite(sessionID, proposed)
      if (denial) enforce(denial)
      if (!pending.has(sessionID)) pending.set(sessionID, new Map())
      pending.get(sessionID).set(input.id ?? input.callID, proposed)
      return
    }

    let denial
    try {
      if (workTools.has(tool) && !isDisabled()) {
        if (!parents.has(sessionID)) {
          // Concurrent calls share the parent lookup, including failures.
          parents.set(sessionID, Promise.resolve().then(() => readParentID(sessionID)))
        }
        if ((await parents.get(sessionID)) != null) return

        // A write that aborts before execute.after can still leave a pending entry.
        const todos = await (pending.has(sessionID) ? readTodos(sessionID) : confirmedTodos(sessionID))
        const result = decide({ tool, todos })
        if (result) {
          const { code } = result
          denial = { code, message: `${instructions[code]}. ${recovery}` }
        }
      }
    } catch {
      denial = gateUnavailable("db_unreadable")
    }

    if (denial) enforce(denial)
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
