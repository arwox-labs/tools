import { isDeepStrictEqual } from "node:util"
import { claimsDone, inspectTodos, isTodoWrite, nonblank } from "./detect.js"

export const LAW = "16. Todo list is architecture (owner 2026-12-12, HARD, every agent and provider). Before work, create a nonempty roadmap for your own provider, session and task. Give each item a stable ID and a checkable result. Keep the list current on every plan change. Never drop an item or reuse another list. Start a fresh list for a new task. Use only in_progress for outstanding work, completed with fresh evidence of success, failed with evidence of failure, or cancelled with a nonblank reason and a replacement_id in the same list. Preserve the original acceptance target through replacement. Reopen failed or stale work before retrying it. A delivery item may stay in_progress through its own commit only for the pre-commit check. Record the resulting evidence before claiming completion. Apply rule 46 to every completion claim."

export const CORRECTION = "Completion withheld. Resolve <list> or report progress without claiming completion."
export const TECHNICAL_CORRECTION = "технические подтверждения в ответе владельцу запрещены: перенеси их в паспорт и ответь словами"
export const MAX_CORRECTIONS = 5
export const EVENT_TYPES = ["session.idle", "session.message", "session.execution.succeeded", "session.execution.failed"]

export const EMPTY_LIST = "GATE[session]: empty_list — пустой todo-лист запрещён. Создай дорожную карту через todowrite — что делаю, что осталось, что уже сделано; каждый пункт SMART с проверяемым результатом."
export const NEED_LIST = "GATE[session]: работа без todo-листа запрещена. Для этой сессии сначала создай СВОЙ todo-лист через todowrite (дорожная карта: что делаю, что осталось, что сделано), затем продолжай."
export const NO_ACTIVE_TODO = "GATE[session]: нет активной задачи — отметь текущий пункт in_progress (дорожная карта)"

export function hasTechnicalLines(text) {
  return ["RUNNER role=", "atom_sha=", "runner_sha=", "transcript=", " sandbox=workspace-write"].some((line) => text.includes(line))
}

// Every tool outside this safe read/control allowlist requires an active roadmap item.
const READ_TOOLS = new Set(["read", "grep", "glob", "list", "todowrite", "question", "skill", "webfetch", "websearch"])
const READ_SHELL = /(^|[;&|]\s*)(git\s+(status|log|diff|rev-list|show|branch)|ps\s|ls\s|cat\s|grep\s|wc\s|tail\s|head\s|diff\s|echo\s|sed\s(?!\s*(?:-[^\s;&|]+\s+)*-(?:-in-place\b|[^-\s;&|]*i))|cut\s|awk\s|find\s|stat\s|sort\s|uniq\s|jq\s|sha256sum\s)/
const fields = ["provider", "session", "task"]

function scopeKey(scope) {
  if (!fields.every((field) => nonblank(scope?.[field]))) return undefined
  return JSON.stringify(fields.map((field) => scope[field]))
}

function gateError(code, id) {
  return new Error(`GATE[session]: ${code}${id ? ` (${id})` : ""}`)
}

function readRecord(read, scope) {
  if (!scopeKey(scope) || typeof read !== "function") throw gateError("source_unavailable")
  let record
  try {
    record = read(scope)
  } catch {
    throw gateError("source_unavailable")
  }
  if (!scopeKey(record)) throw gateError("source_unavailable")
  if (scopeKey(record) !== scopeKey(scope)) throw gateError("scope_mismatch")
  if (!Number.isSafeInteger(record.revision) || record.revision < 0 ||
      !Array.isArray(record.items) || !record.items.every((item) => nonblank(item?.id)) ||
      !Array.isArray(record.retained_ids) || !record.retained_ids.every(nonblank) ||
      !record.targets || typeof record.targets !== "object" || Array.isArray(record.targets) ||
      !record.checks || typeof record.checks !== "object" || Array.isArray(record.checks)) {
    throw gateError("source_unavailable")
  }
  if (record.claim_revision !== record.revision) throw gateError("stale_revision")
  if ((record.revision === 0) !== (record.items.length === 0) ||
      record.retained_ids.some((id) => !record.items.some((item) => item.id === id))) {
    throw gateError("source_unavailable")
  }
  return record
}

function isClosing(command) {
  return typeof command === "string" && ["git ", "gh ", "tail-guard", "atom-gate", "todo-gate", "task-block", "roadmap-check"].some((marker) => command.includes(marker))
}

export function gateTool(scope, tool, args, read) {
  if (isTodoWrite(tool) && Array.isArray(args?.todos) && args.todos.length === 0) throw new Error(EMPTY_LIST)
  const record = readRecord(read, scope)
  if (isTodoWrite(tool)) {
    const [problem] = inspectTodos(args?.todos, {
      previous: record.items, retained: record.retained_ids, record,
    })
    if (problem?.code === "empty_list") throw new Error(EMPTY_LIST)
    if (problem) throw gateError(problem.code, problem.id)
    return { revision: record.revision, todos: structuredClone(args.todos) }
  }
  if (!record.items.length) throw new Error(NEED_LIST)
  if (tool === "shell" || tool === "bash") {
    const command = args?.command
    if (isClosing(command)) return
    if (typeof command === "string" && READ_SHELL.test(command) && record.items.every((todo) => todo.status === "completed")) return
  }
  if (!READ_TOOLS.has(tool) && !record.items.some((todo) => todo.status === "in_progress")) {
    throw new Error(NO_ACTIVE_TODO)
  }
}

export async function setup(ctx) {
  // The host supplies authenticated tuple bindings and the committed journal.
  const read = ctx.todoGate?.read?.bind(ctx.todoGate)
  const scopeOf = (event) => ctx.todoGate?.scopeOf?.(event)
  const sessions = new Map()

  function blockers(scope) {
    const state = sessions.get(scopeKey(scope))
    if (state?.problem) return [state.problem]
    if (state?.write) return ["write_unconfirmed"]
    try {
      const record = readRecord(read, scope)
      return inspectTodos(record.items, { retained: record.retained_ids, record, claim: true })
        .map((item) => `${item.content} [${item.code}]`)
    } catch (error) {
      return [error.message]
    }
  }

  await ctx.session.hook("context", (event) => {
    const open = blockers(scopeOf(event))
    const block = open.length ? `\nTODO BLOCKERS: ${open.join("; ")}` : ""
    event.system.push({ type: "text", text: LAW + block })
  })

  if (typeof ctx.tool?.hook === "function") {
    await ctx.tool.hook("execute.before", (input, output) => {
      const scope = scopeOf(input)
      const tool = input?.tool ?? input?.name
      const args = output?.args ?? input?.args ?? input?.input
      if (!isTodoWrite(tool)) return gateTool(scope, tool, args, read)

      const key = scopeKey(scope)
      const state = sessions.get(key) ?? {}
      if (state.write) throw gateError("write_unconfirmed")
      if (key) sessions.set(key, state)
      try {
        const callID = input.id ?? input.callID
        if (!nonblank(callID)) throw gateError("source_unavailable")
        state.write = { ...gateTool(scope, tool, args, read), callID, tool }
      } catch (error) {
        state.problem = error.message
        throw error
      }
    })

    await ctx.tool.hook("execute.after", (input, output) => {
      const tool = input?.tool ?? input?.name
      if (!isTodoWrite(tool)) return
      const scope = scopeOf(input)
      const state = sessions.get(scopeKey(scope))
      const write = state?.write
      const callID = input.id ?? input.callID
      if (!write || write.callID !== callID || write.tool !== tool) throw gateError("write_unconfirmed")
      delete state.write
      try {
        if (input.status === "error" || input.error || output?.error ||
            ["error", "failed", "cancelled"].includes(output?.status)) {
          throw gateError("write_failed")
        }
        const record = readRecord(read, scope)
        if (record.revision !== write.revision + 1 || !isDeepStrictEqual(record.items, write.todos) ||
            (output?.todos !== undefined && !isDeepStrictEqual(output.todos, write.todos))) {
          throw gateError("write_unconfirmed")
        }
        delete state.problem
      } catch (error) {
        state.problem = error.message
        throw error
      }
    })
  }

  const controller = new AbortController()
  void (async () => {
    try {
      for await (const event of ctx.event.subscribe({ types: EVENT_TYPES, signal: controller.signal })) {
        if (event.type === "session.message") continue
        const scope = scopeOf(event)
        const state = sessions.get(scopeKey(scope))
        if (event.type === "session.execution.failed" && state?.write?.callID &&
            state.write.callID === event.callID) {
          delete state.write
          state.problem = gateError("write_failed").message
        }
        const sessionID = scope?.session ?? event.sessionID ?? event.properties?.sessionID
        if (!sessionID) continue
        const messages = await ctx.session.context({ sessionID })
        const last = messages.filter((item) => item.info?.role === "assistant").at(-1)
        const text = last?.parts?.filter((part) => part.type === "text").map((part) => part.text).join("") ?? ""
        const technical = hasTechnicalLines(text)
        if (!technical && !claimsDone(text)) continue
        const open = blockers(scope)
        if (!technical && !open.length) continue

        const key = scopeKey(scope)
        if (key && ctx.storage) {
          const counter = "todo-gate/" + key
          ctx.storage.set(counter, (Number(ctx.storage.get(counter)) || 0) + 1)
        }
        // Event corrections are diagnostic. Only the host can withhold an answer.
        await ctx.session.prompt({
          sessionID,
          text: technical ? TECHNICAL_CORRECTION : CORRECTION.replace("<list>", () => open.join("; ")),
        })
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
