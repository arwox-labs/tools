import { spawn } from "node:child_process"
import { appendFileSync, mkdirSync } from "node:fs"

const SAVE_COMMAND = "/root/workspaces/tools/bin/agent-runs-save"
const LOG_FILE = "/root/workspaces/tools/logs/agent-runs.log"
const DEBOUNCE_MS = 20_000
const TIMEOUT_MS = 60_000

function logLine(message) {
  try {
    mkdirSync("/root/workspaces/tools/logs", { recursive: true })
    appendFileSync(LOG_FILE, `${new Date().toISOString()} ${message}\n`)
  } catch {}
}

function runSave(sessionID) {
  let child
  try {
    child = spawn(SAVE_COMMAND, ["--session", sessionID], {
      detached: true,
      stdio: ["ignore", "pipe", "pipe"],
    })
    child.unref()

    let output = ""
    const record = (chunk) => {
      output += chunk.toString()
      const lines = output.split(/\r?\n/)
      output = lines.pop() ?? ""
      for (const line of lines) if (line) logLine(line)
    }
    child.stdout.on("data", record)
    child.stderr.on("data", record)
    child.on("error", (error) => logLine(`ERROR session=${sessionID} ${error.message}`))
    child.on("close", (code, signal) => {
      if (output) logLine(output)
      if (code !== 0) logLine(`ERROR session=${sessionID} exit=${code ?? signal ?? "unknown"}`)
    })

    const timeout = setTimeout(() => {
      try {
        process.kill(-child.pid, "SIGTERM")
        logLine(`ERROR session=${sessionID} timeout=60000ms`)
      } catch (error) {
        logLine(`ERROR session=${sessionID} timeout kill: ${error.message}`)
      }
    }, TIMEOUT_MS)
    timeout.unref()
    child.once("close", () => clearTimeout(timeout))
  } catch (error) {
    logLine(`ERROR session=${sessionID} ${error?.message ?? String(error)}`)
  }
}

export async function setup(ctx) {
  const controller = new AbortController()
  const lastRun = new Map()
  let missingIdLogged = false

  void (async () => {
    try {
      for await (const ev of ctx.event.subscribe({ types: ["session.idle"], signal: controller.signal })) {
        try {
          // Public v2 event payload lives under ev.data.
          const sessionID = ev?.data?.sessionID ?? ev?.sessionID ?? ev?.properties?.sessionID
          if (!sessionID) {
            if (!missingIdLogged) {
              missingIdLogged = true
              logLine("ERROR event session.idle without sessionID (logged once)")
            }
            continue
          }
          const now = Date.now()
          if (now - (lastRun.get(sessionID) ?? 0) < DEBOUNCE_MS) continue
          lastRun.set(sessionID, now)
          runSave(sessionID)
        } catch (error) {
          logLine(`ERROR event ${error?.message ?? String(error)}`)
        }
      }
    } catch (error) {
      if (error?.name !== "AbortError") logLine(`ERROR subscription ${error?.message ?? String(error)}`)
    }
  })()

  return () => controller.abort()
}

let Plugin
try { ({ Plugin } = await import("@opencode/plugin")) } catch {}
export default (Plugin ? Plugin.define({ id: "agent-runs", setup }) : { id: "agent-runs", setup })
