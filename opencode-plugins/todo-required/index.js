import { execFile } from "node:child_process"
import { appendFileSync, statSync } from "node:fs"

const gatePath = "/root/workspaces/tools/bin/todo-gate"
const modePath = "/root/workspaces/tools/bin/gates-mode"
const database = "/root/.local/share/opencode/opencode.db"
const logFile = "/root/workspaces/tools/state/todo-required.log"
const switchFile = "/root/workspaces/tools/state/todo-required.off"
const workTools = new Set(["shell", "bash", "execute", "write", "edit"])

const instructions = {
  no_active: "mark the current item in_progress",
  dropped_item: "keep every open item; mark completed or cancelled with reason",
}

async function rejectInStrictMode(sessionID) {
  try {
    return await new Promise((resolve, reject) => {
      const command = 'source "$1" || exit 2; gate_decision B todo-required 1'
      const child = execFile("/bin/bash", ["-p", "-c", command, "todo-required", modePath], {
        env: { ...process.env, OPENCODE_SESSION_ID: sessionID },
        timeout: 2000,
        killSignal: "SIGKILL",
      }, (error, _stdout, stderr) => resolve(error?.code === 1 && stderr.trim() === "GATE[reject] todo-required"))
      child.stdin.on("error", reject)
      child.stdin.end()
    })
  } catch {
    // Keep the tool available if the mode helper cannot give a decision.
    return false
  }
}

async function enforce({ code, message }, sessionID) {
  if (code !== "no_progress" && (code === "dropped_item" || await rejectInStrictMode(sessionID))) {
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

function checkRoadmap(DatabaseSync, sessionID) {
  const db = new DatabaseSync(database, { readOnly: true })
  try {
    const row = db.prepare(`
      SELECT json_extract(data, '$.state.input.todos') AS todos
      FROM session_part
      WHERE session_id = ? AND type = 'tool'
        AND lower(json_extract(data, '$.name')) IN ('todowrite', 'todo-write')
        AND json_extract(data, '$.state.status') = 'completed'
      ORDER BY time_updated DESC, ordinal DESC, rowid DESC
      LIMIT 1
    `).get(sessionID)

    const todos = row ? JSON.parse(row.todos) : []
    if (!Array.isArray(todos)) return gateUnavailable("invalid_roadmap")
    if (!todos.length) return { code: "no_roadmap", message: "сначала создай карту задач" }
    if (!todos.some((item) => item?.status === "in_progress")) {
      return { code: "no_active", message: instructions.no_active }
    }
    return { todos }
  } finally {
    db.close()
  }
}

async function setup(ctx) {
  try {
    if (typeof ctx?.tool?.hook !== "function") return
    let active = false
    const progress = new Map()
    await ctx.tool.hook("execute.before", async (input, output) => {
      if (!active) return
      const { sessionID } = input ?? {}
      if (!sessionID) return

      const tool = input.tool ?? input.name
      if (tool === "todowrite") {
        const args = output?.args ?? input.args ?? input.input
        const proposed = Array.isArray(args?.todos) ? args.todos : undefined
        const denial = await checkWrite(sessionID, proposed)
        if (denial) await enforce(denial, sessionID)
        return
      }
      if (!workTools.has(tool) || process.env.TODO_REQUIRED_OFF === "1") return

      let denial
      try {
        if (statSync(switchFile, { throwIfNoEntry: false })) return
        const { DatabaseSync } = await import("node:sqlite")
        denial = checkRoadmap(DatabaseSync, sessionID)
        if (denial.todos) {
          const signature = JSON.stringify(denial.todos)
          const previous = progress.get(sessionID)
          const calls = previous?.signature === signature ? previous.calls + 1 : 1
          progress.set(sessionID, { signature, calls })
          denial = calls >= 3 ? { code: "no_progress" } : null
        } else {
          progress.delete(sessionID)
        }
      } catch {
        denial = gateUnavailable("db_unreadable")
      }
      if (denial) await enforce(denial, sessionID)
    })
    active = true
  } catch {
    return
  }
}

export default { id: "todo-required", setup }
