import { execFile } from "node:child_process"
import { appendFileSync } from "node:fs"

const gatePath = "/root/workspaces/tools/bin/todo-gate"
const database = "/root/.local/share/opencode/opencode.db"
const logFile = "/root/workspaces/tools/state/todo-required.log"

const instructions = {
  no_list: "create the roadmap with todowrite first",
  no_active: "mark the current item in_progress",
  dropped_item: "keep every open item; mark completed or cancelled with reason",
}

function enforce({ code, message }) {
  const strict = (process.env.GATES_MODE || "warn") === "strict"
  if (code === "no_roadmap" || code === "dropped_item" || strict) {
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

function readParentID(DatabaseSync, sessionID) {
  const db = new DatabaseSync(database, { readOnly: true })
  try {
    return db.prepare("SELECT parent_id FROM session_v2 WHERE id = ?").get(sessionID)?.parent_id ?? null
  } finally {
    db.close()
  }
}

function hasRoadmap(DatabaseSync, sessionID) {
  const db = new DatabaseSync(database, { readOnly: true })
  try {
    return Boolean(db.prepare(`
      SELECT 1
      FROM session_part
      WHERE session_id = ? AND type = 'tool'
        AND json_extract(data, '$.name') = 'todowrite'
      LIMIT 1
    `).get(sessionID))
  } finally {
    db.close()
  }
}

async function setup(ctx) {
  try {
    if (typeof ctx?.tool?.hook !== "function") return
    let active = false
    await ctx.tool.hook("execute.before", async (input, output) => {
      if (!active) return
      const { sessionID } = input ?? {}
      if (!sessionID) return

      const tool = input.tool ?? input.name
      if (tool === "todowrite") {
        const args = output?.args ?? input.args ?? input.input
        const proposed = Array.isArray(args?.todos) ? args.todos : undefined
        const denial = await checkWrite(sessionID, proposed)
        if (denial) enforce(denial)
        return
      }

      let denial
      try {
        const { DatabaseSync } = await import("node:sqlite")
        if (!readParentID(DatabaseSync, sessionID) && !hasRoadmap(DatabaseSync, sessionID)) {
          denial = { code: "no_roadmap", message: "сначала создай карту задач" }
        }
      } catch {
        denial = gateUnavailable("db_unreadable")
      }
      if (denial) enforce(denial)
    })
    active = true
  } catch {
    return
  }
}

export default { id: "todo-required", setup }
