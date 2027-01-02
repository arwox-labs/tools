import { execFile } from "node:child_process"
import { appendFileSync, statSync } from "node:fs"
import { resolve, sep } from "node:path"

export function isIncidentsDir(dir) {
  if (typeof dir !== "string" || !dir.trim()) return false
  const directory = resolve(dir)
  const incidents = "/root/workspaces/projects/incidents"
  return directory === incidents || directory.startsWith(incidents + sep)
}

const gatePath = "/root/workspaces/tools/bin/todo-gate"
const logFile = "/root/workspaces/tools/state/todo-required.log"
const workTools = new Set(["shell", "bash", "execute", "write", "edit"])

const instructions = {
  no_active: "mark the current item in_progress",
  no_roadmap: "сначала создай карту задач",
  roadmap_stale: "update the roadmap after 10 minutes",
  dropped_item: "keep every open item; mark completed or cancelled with reason",
}

async function enforce({ code, message }, warnOnly = false) {
  const prefix = warnOnly ? "TODO-REQUIRED[WARN]" : "TODO-REQUIRED[DENY]"
  const warning = `${prefix}: ${code}: ${message}`
  console.error(warning)
  try {
    appendFileSync(logFile, `${new Date().toISOString()} ${warning}\n`)
  } catch {
    // A logging failure must not change the enforcement decision.
  }
  if (!warnOnly) throw Object.assign(new Error(warning), { code })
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
            const instruction = "copy the previous list verbatim, change only the status of the active item, add new items only at the end, never drop, rename, reorder or clear items"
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

async function checkRoadmap(sessionID) {
  try {
    return await new Promise((resolve) => {
      execFile(gatePath, ["--roadmap-hook", "--session", sessionID],
        { env: process.env, timeout: 2000, killSignal: "SIGKILL" }, (error, stdout, stderr) => {
          if (error) return resolve(gateUnavailable(error.killed ? "gate_timeout" : error.code ?? error.signal ?? error.message))
          try {
            const result = JSON.parse(stdout)
            if (stderr.trim() || !result || typeof result !== "object") throw new Error("bad_answer")
            if (result.code === "gate_unavailable") {
              return resolve(gateUnavailable(result.diagnostic || "missing_diagnostic"))
            }
            if (!["ok", "no_roadmap", "roadmap_stale", "no_active"].includes(result.code) ||
                (result.code !== "no_roadmap" &&
                 (typeof result.signature !== "string" || !result.signature.length))) throw new Error("bad_answer")
            resolve({ ...result, message: instructions[result.code] })
          } catch {
            resolve(gateUnavailable("bad_answer"))
          }
        })
    })
  } catch (error) {
    return gateUnavailable(error.code ?? error.name)
  }
}

async function gateAllows(sessionID) {
  return await new Promise((resolve) => {
    try {
      execFile("bash", ["-c", 'source /root/workspaces/tools/bin/gates-mode && gate_decision B todo-required 1'],
        { env: { ...process.env, OPENCODE_SESSION_ID: sessionID }, timeout: 2000, killSignal: "SIGKILL" },
        (error) => resolve(!error))
    } catch {
      resolve(false)
    }
  })
}

async function setup(ctx) {
  try {
    if (typeof ctx?.tool?.hook !== "function") return
    let active = false
    const cache = new Map()
    const signature = () => {
      try {
        const database = process.env.TODO_GATE_DB || "/root/.local/share/opencode/opencode.db"
        return [database, `${database}-wal`].map(path => {
          const stat = statSync(path, { bigint: true, throwIfNoEntry: false })
          return stat ? `${stat.dev}:${stat.ino}:${stat.size}:${stat.mtimeNs}:${stat.ctimeNs}` : "missing"
        }).join("|")
      } catch { return null }
    }
    // Never infer success from proposed TODOs. Read committed storage again.
    await ctx.tool.hook("execute.after", async (input) => {
      if (["todowrite", "todo-write"].includes(input?.tool ?? input?.name)) cache.delete(input.sessionID)
    })
    await ctx.tool.hook("execute.before", async (input, output) => {
      if (!active) return
      const { sessionID } = input ?? {}
      if (!sessionID) return

      const tool = input.tool ?? input.name
      if (tool === "todowrite" || tool === "todo-write") {
        cache.delete(sessionID)
        const args = output?.args ?? input.args ?? input.input
        const proposed = Array.isArray(args?.todos) ? args.todos : undefined
        const denial = await checkWrite(sessionID, proposed)
        if (denial) await enforce(denial, denial.code === "gate_unavailable")
        return
      }
      if (!workTools.has(tool)) return

      const currentSignature = signature()
      const previous = cache.get(sessionID)
      let denial
      if (currentSignature !== null && previous?.signature === currentSignature &&
          Date.now() - previous.checkedAt < 30000) {
        denial = previous.result
      } else {
        cache.delete(sessionID)
        denial = await checkRoadmap(sessionID)
        const afterSignature = signature()
        if (denial.code !== "gate_unavailable" && currentSignature !== null &&
            currentSignature === afterSignature) {
          cache.set(sessionID, { signature: currentSignature, checkedAt: Date.now(), result: denial })
        }
      }
      if (denial.code === "ok") return
      if (denial) {
        if (denial.code === "no_active" && isIncidentsDir(ctx.location?.directory)) {
          await enforce(denial, true)
          return
        }
        const warnOnly = denial.code === "gate_unavailable" || denial.code === "roadmap_stale" || await gateAllows(sessionID)
        await enforce(denial, warnOnly)
      }
    })
    active = true
  } catch {
    return
  }
}

export default { id: "todo-required", setup }
