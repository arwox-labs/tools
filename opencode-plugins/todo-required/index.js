import { statSync } from "node:fs"

const database = "/root/.local/share/opencode/opencode.db"
const switchFile = "/root/workspaces/tools/state/todo-required.off"
const workTools = new Set(["shell", "bash", "execute", "write", "edit", "subagent", "task"])

const instructions = {
  no_list: "create the roadmap with todowrite first",
  no_active: "mark the current item in_progress",
}

export function decide({ tool, todos }) {
  if (!workTools.has(tool)) return null
  if (!Array.isArray(todos)) return { code: "no_list" }
  return todos.some((item) => item?.status === "in_progress") ? null : { code: "no_active" }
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

export function createHooks({ readTodos }) {
  const cache = new Map()

  async function beforeExecute(input, output) {
    let denial
    try {
      const tool = input?.tool ?? input?.name
      const sessionID = input?.sessionID
      const args = output?.args ?? input?.args ?? input?.input
      if (!sessionID) return
      if (tool === "todowrite" && Array.isArray(args?.todos)) {
        cache.set(sessionID, structuredClone(args.todos))
      }
      if (!workTools.has(tool)) return
      if (process.env.TODO_REQUIRED_OFF === "1" || statSync(switchFile, { throwIfNoEntry: false })) return

      if (!cache.has(sessionID)) {
        const todos = await readTodos(sessionID)
        // A todowrite may have filled the cache while the read was pending.
        if (!cache.has(sessionID)) cache.set(sessionID, todos)
      }
      denial = decide({ tool, todos: cache.get(sessionID) })
    } catch {
      return
    }

    if (denial) {
      const { code } = denial
      throw Object.assign(new Error(`TODO-REQUIRED[DENY]: ${code}: ${instructions[code]}`), { code })
    }
  }

  function afterExecute(input, output) {
    try {
      const tool = input?.tool ?? input?.name
      const sessionID = input?.sessionID
      if (tool === "todowrite" && sessionID && Array.isArray(output?.todos)) {
        cache.set(sessionID, structuredClone(output.todos))
      }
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
      async readTodos(sessionID) {
        const { DatabaseSync } = await import("node:sqlite")
        return readTodos(DatabaseSync, sessionID)
      },
    })
    await ctx.tool.hook("execute.before", beforeExecute)
    await ctx.tool.hook("execute.after", afterExecute)
  } catch {
    return
  }
}

export default { id: "todo-required", setup }
