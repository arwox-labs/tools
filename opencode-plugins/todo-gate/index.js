import { abandonedWork, defersWork, openTodos } from "./detect.js"
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"

export const LAW = "TODO-GATE [owner 07.12, HARD, every agent, every session]: the todo list is the roadmap and the acceptance record of THIS session. Every session keeps its OWN list in its OWN directory — its own roadmap: what I am doing now, what is left, what is already done. Rules the SYSTEM enforces: (1) create a todo list with todowrite BEFORE doing work; (2) an empty list is rejected — fill SMART items, each with a clear, checkable result; (3) while any item is pending or in_progress you may NOT claim done/pass/success/gotovo/vyplneno; (4) a new task starts a NEW list; (5) never drop items silently — a dropped item is unfinished work. Close each item with todowrite and fresh evidence."

export const CORRECTION = "Your reply claims completion while the todo list still has open items: <list>. Either finish them now and update todowrite, or state honestly which are open using exactly one line 'Контрольная точка: <owner action>' per item that truly needs the owner. Do not end with a partial status."
export const TAIL_CORRECTION = "TAIL-GATE: в списке остаются незакрытые пункты, а ответ переносит работу на потом. Закрой пункты сейчас либо оформи перенос одной строкой 'Контрольная точка: <действие владельца>' для каждого пункта, который реально требует владельца."
export const TECHNICAL_CORRECTION = "технические подтверждения в ответе владельцу запрещены: перенеси их в паспорт и ответь словами"
export const MAX_CORRECTIONS = 5
export const EVENT_TYPES = ["session.idle", "session.message", "session.execution.succeeded", "session.execution.failed"]

export const EMPTY_LIST = "GATE[session]: пустой todo-лист запрещён. Создай дорожную карту через todowrite — что делаю, что осталось, что уже сделано; каждый пункт SMART с проверяемым результатом."
export const NEED_LIST = "GATE[session]: работа без todo-листа запрещена. Для этой сессии сначала создай СВОЙ todo-лист через todowrite (дорожная карта: что делаю, что осталось, что сделано), затем продолжай."
export const NO_ACTIVE_TODO = "GATE[session]: нет активной задачи — отметь текущий пункт in_progress (дорожная карта)"

export function hasTechnicalLines(text) {
  return ["RUNNER role=", "atom_sha=", "runner_sha=", "transcript=", " sandbox=workspace-write"].some((line) => text.includes(line))
}

// Every tool outside this safe read/control allowlist requires an active roadmap item.
const READ_TOOLS = new Set(["read", "grep", "glob", "list", "todowrite", "question", "skill", "webfetch", "websearch"])
const sessions = new Map()
const todoDirectory = "/tmp/opencode/todo"

export function __resetMemory() {
  sessions.clear()
}

function isClosing(command) {
  return typeof command === "string" && ["git ", "gh ", "tail-guard", "atom-gate", "todo-gate", "task-block", "roadmap-check"].some((marker) => command.includes(marker))
}

function stateOf(id) {
  let s = sessions.get(id)
  if (!s) {
    s = { armed: true, todos: [] }
    sessions.set(id, s)
  }
  if (s.todos.length === 0) {
    try {
      const safeID = String(id).replace(/[^A-Za-z0-9_-]/g, "_")
      const todos = JSON.parse(readFileSync(join(todoDirectory, `${safeID}.json`), "utf8"))
      if (Array.isArray(todos) && todos.length > 0) {
        s.todos = todos
        s.armed = false
      }
    } catch {
      // Missing or malformed state is treated as an empty list.
    }
  }
  return s
}

// Pure gate shared by the tool hook and the tests.
export function gateTool(sessionID, tool, args) {
  const s = stateOf(sessionID || "current")
  if (tool === "todowrite") {
    const todos = Array.isArray(args?.todos) ? args.todos : []
    if (todos.length === 0) throw new Error(EMPTY_LIST)
    s.todos = todos
    s.armed = false
    try {
      const safeID = String(sessionID || "current").replace(/[^A-Za-z0-9_-]/g, "_")
      mkdirSync(todoDirectory, { recursive: true })
      writeFileSync(join(todoDirectory, `${safeID}.json`), JSON.stringify(todos))
    } catch {
      // Persistence is best-effort; retain the in-memory gate state.
    }
    return
  }
  const command = args?.command
  const closing = (tool === "shell" || tool === "bash") && isClosing(command)
  if (closing) {
    if (s.todos.length === 0) throw new Error(NEED_LIST)
    return
  }
  if (!READ_TOOLS.has(tool)) {
    if (s.armed || s.todos.length === 0) throw new Error(NEED_LIST)
    if (!s.todos.some((todo) => todo.status === "in_progress")) throw new Error(NO_ACTIVE_TODO)
  }
}

export async function setup(ctx) {
  let latest = []
  await ctx.session.hook("context", (event) => {
    const open = openTodos(latest)
    const block = open.length ? `\nOPEN TODOS (do not lose): ${open.map((todo) => `- ${todo.content} [${todo.status}]`).join(" ")}` : ""
    event.system.push({ type: "text", text: LAW + block })
  })

  // System gate: reject empty lists and block file work before a list exists.
  try {
    if (typeof ctx?.tool?.hook === "function") {
      await ctx.tool.hook("execute.before", (input, output) => {
        try {
          const id = input?.sessionID ?? input?.session?.id ?? input?.properties?.sessionID ?? "current"
          const tool = input?.tool ?? input?.name
          const args = output?.args ?? input?.args ?? input?.input
          gateTool(id, tool, args)
        } catch (error) {
          if (error && (error.message === EMPTY_LIST || error.message === NEED_LIST || error.message === NO_ACTIVE_TODO)) throw error
          // Internal errors leave the call untouched.
        }
      })
    }
  } catch {
    // Tool hooks unavailable in this build: keep the plugin fail-open.
  }

  const controller = new AbortController()
  void (async () => {
    try {
      for await (const ev of ctx.event.subscribe({ types: EVENT_TYPES, signal: controller.signal })) {
        const sessionID = ev.sessionID ?? ev.properties?.sessionID
        if (!sessionID) continue

        const type = ev?.type
        const role = ev?.properties?.info?.role ?? ev?.info?.role
        if (type === "session.message") {
          // Only a new USER message starts a new task: reset the per-turn counter
          // and re-arm the list requirement.
          if (role !== "user") continue
          ctx.storage.set("todo-gate/" + sessionID, 0)
          stateOf(sessionID).armed = true
          continue
        }

        const messages = await ctx.session.context({ sessionID })
        latest = messages
        const open = openTodos(messages)
        const last = messages.filter((item) => item.info?.role === "assistant").at(-1)
        const text = last?.parts?.filter((part) => part.type === "text").map((part) => part.text).join("") ?? ""
        const technical = hasTechnicalLines(text)
        if (!open.length && !technical) {
          ctx.storage.set("todo-gate/" + sessionID, 0)
          // Task finished: the next action must start a fresh list.
          if (stateOf(sessionID).todos.length) stateOf(sessionID).armed = true
          continue
        }
        if (!technical && !abandonedWork(text)) {
          ctx.storage.set("todo-gate/" + sessionID, 0)
          continue
        }

        const key = "todo-gate/" + sessionID
        const count = Number(ctx.storage.get(key)) || 0
        if (count >= MAX_CORRECTIONS) continue
        ctx.storage.set(key, count + 1)
        const list = open.map((todo) => todo.content).join("; ")
        await ctx.session.prompt({ sessionID, text: technical ? TECHNICAL_CORRECTION : defersWork(text) ? TAIL_CORRECTION : CORRECTION.replace("<list>", list) })
      }
    } catch (error) {
      if (error?.name !== "AbortError") throw error
    }
  })()

  return () => controller.abort()
}

let Plugin
try { ({ Plugin } = await import("@opencode/plugin")) } catch {}
export default (Plugin ? Plugin.define({ id: "todo-gate", setup }) : { id: "todo-gate", setup })
