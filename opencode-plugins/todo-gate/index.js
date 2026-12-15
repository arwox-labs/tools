import { createHash } from "node:crypto"
import fs from "node:fs"
import { basename, dirname, isAbsolute, join } from "node:path"
import { isDeepStrictEqual } from "node:util"
import { claimsDone, inspectTodos, isTodoWrite, nonblank } from "./detect.js"

function writeLoadJournal() {
  const { TODO_GATE_RUN_ID: runId, TODO_GATE_HOST_VERSION: hostVersion, XDG_STATE_HOME: state } = process.env
  if (!/^run\.[a-zA-Z0-9]{8}$/.test(runId ?? "") || !state || !isAbsolute(state) ||
      basename(state) !== "state" || basename(dirname(state)) !== runId) return

  const directory = join(state, "todo-gate")
  const record = {
    run_id: runId,
    host_pid: process.pid,
    host_version: hostVersion || "unknown",
    plugin_sha: createHash("sha256").update(fs.readFileSync(new URL(import.meta.url))).digest("hex"),
    loaded_at: new Date().toISOString(),
  }
  fs.mkdirSync(directory, { recursive: true, mode: 0o700 })
  fs.writeFileSync(join(directory, "roadmap-journal.json"), `${JSON.stringify(record)}\n`, { flag: "wx", mode: 0o600 })
}

try { writeLoadJournal() }
catch (error) {
  if (error?.code !== "EEXIST") console.warn("TODO-GATE: WARN reason=load_journal_unavailable")
}

export const LAW = `16. Maintain a nonempty roadmap for the host-bound provider, session and task before starting work. Give each item a stable ID and a checkable acceptance target. Retain every ID and update the roadmap whenever the plan changes. Start a fresh list only at an authenticated new task boundary.
    Reconcile every owner message in the session with the last accepted todo list and update it through native todowrite before the next action. Submit the full list and preserve every other item and its ID. Add 1 item for a new task, edit only the clarification's own item, and resubmit the unchanged list for a status question. Confirm each message only after its todowrite is accepted. If interrupted before acceptance, keep the message open and reconcile it against the latest accepted list before resuming work or replying.
    Use exactly 4 item states:
    - in_progress: queued, active or reopened work.
    - completed: fresh verifier evidence records a passing check for this item, target and committed revision.
    - failed: verifier evidence records the failed check and its observed result. Reopen the item before retrying.
    - cancelled: record a nonblank reason and a distinct replacement_id in the same list. Preserve the acceptance target at every link. A replacement chain must be acyclic and end in verified completed work before delivery.
    Start new items in_progress. Reopen stale work and clear stale evidence. A delivery item may remain in_progress through the action that produces its evidence. Apply the rule 46 machine check before claiming delivery. A missing, unreadable, stale or foreign roadmap source produces a warning and allows tool execution.`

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

const fields = ["provider", "session", "task"]

function scopeKey(scope) {
  if (!fields.every((field) => nonblank(scope?.[field]))) return undefined
  return JSON.stringify(fields.map((field) => scope[field]))
}

function gateError(code, id) {
  return Object.assign(new Error(`GATE[session]: ${code}${id ? ` (${id})` : ""}`), { code })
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

export function killSwitch() {
  if (process.env.TODO_GATE_OFF === "1") return true
  try { fs.statSync("/root/workspaces/tools/state/gate.off"); return true }
  catch (error) { if (error.code === "ENOENT") return false; warn("kill_switch_unavailable"); return true }
}

function warn(code, report = console.warn) {
  try { report(`TODO-GATE: WARN reason=${code}`) } catch {}
}

// D01: host I/O and each event-next attempt have a deadline and input cap.
// CLI stdin, fd 3 and child waits live in bin/ and cannot be bounded here.
export const WAIT_TIMEOUT_MS = 1000
export const MAX_INPUT_BYTES = 1024 * 1024

function boundedInput(value) {
  // Host data must be plain, serializable data, never an unbounded stream.
  const json = JSON.stringify(value)
  if (json !== undefined && Buffer.byteLength(json) > MAX_INPUT_BYTES) throw gateError("input_too_large")
  return value
}

// Every external Promise has a deadline, size cap and cooperative cancellation.
// A timed-out writer may have committed: only a later durable lookup can confirm it.
function waitFor(operation, current = () => !killSwitch(), timeoutMs = WAIT_TIMEOUT_MS) {
  return new Promise((resolve, reject) => {
    const controller = new AbortController()
    let settled = false, deadline, poll
    const finish = (error, value) => {
      if (settled) return
      settled = true
      clearTimeout(deadline); clearInterval(poll)
      if (error) controller.abort()
      error ? reject(error) : resolve(value)
    }
    const check = () => {
      try { if (!current()) { finish(gateError("gate_off")); return false } }
      catch { finish(gateError("source_unavailable")); return false }
      return true
    }
    deadline = setTimeout(() => finish(gateError("timeout")), timeoutMs)
    poll = setInterval(check, 10)
    if (!check()) return
    Promise.resolve().then(() => {
      if (!check()) throw gateError("gate_off")
      return operation(controller.signal)
    }).then(value => {
      if (settled || !check()) return
      try { finish(null, boundedInput(value)) } catch (error) { finish(error) }
    }, error => finish(error))
  })
}

function reason(error) {
  // Even proxies, throwing getters, Symbols and null are safe in the error path.
  try {
    if (error && typeof error === "object") {
      const code = error.code
      if (typeof code === "string" && /^[a-z_]{1,64}$/.test(code)) return code
    }
  } catch {}
  return "source_unavailable"
}

function receiptProblem(todos, record, revision) {
  for (const item of todos ?? []) {
    if (item?.status !== "completed" && item?.status !== "failed") continue
    const receipt = record.checks?.[item.evidence]
    if (!receipt || !fields.every(field => receipt[field] === record[field]) ||
        !Number.isSafeInteger(receipt.revision) || receipt.revision !== revision) return "invalid_evidence"
  }
}

// Only the protected host calls these handlers. The task-start manifest comes
// from its accepted assignment, never from todowrite. On restart it must replay
// that original registration before attempting release.
function completionHandlers(host, unavailable) {
  const plans = new Map()

  function startTask(scope, criteria) {
    const key = scopeKey(scope)
    boundedInput(criteria)
    if (!key || !Array.isArray(criteria) || !criteria.length) throw gateError("source_unavailable")
    const plan = new Map()
    for (const criterion of criteria) {
      if (!nonblank(criterion?.id) || !nonblank(criterion.target) || plan.has(criterion.id))
        throw gateError("invalid_item")
      plan.set(criterion.id, criterion.target)
    }
    if (plans.has(key) && !isDeepStrictEqual(plans.get(key), plan)) throw gateError("plan_already_sealed")
    plans.set(key, plan)
  }

  function release(scope, text) {
    const deny = (status, reason, id) => ({ status, reason, id, blockedText: text })
    try {
      const key = scopeKey(scope)
      const plan = plans.get(key)
      if (!plan || typeof text !== "string") return deny(2, "source_unavailable")
      const blocked = unavailable(scope)
      if (blocked) return deny(2, blocked)
      // Capture the buffer's revision before entering the host writer's lock.
      // All evidence reads and the exact-buffer enqueue occur under that lock.
      const expected = host.readCommitted(scope)?.revision
      const tx = host.beginRelease(scope)
      try {
        const changed = unavailable(scope)
        if (changed) return deny(2, changed)
        const source = structuredClone(boundedInput(host.readCommitted(scope)))
        if (scopeKey(source) !== key) return deny(2, source ? "scope_mismatch" : "source_unavailable")
        if (source.revision !== expected) return deny(2, "stale_revision")
        if (source.pendingWrites !== 0) return deny(2, "write_unconfirmed")
        if (!Array.isArray(source.items)) return deny(2, "source_unavailable")
        const ids = new Set(source.items.map(item => item?.id))
        for (const [id, target] of plan) {
          if (!ids.has(id)) return deny(1, "missing_item", id)
          if (!Object.hasOwn(source.targets ?? {}, id) || source.targets[id] !== target)
            return deny(1, "invalid_replacement", id)
        }
        const record = readRecord(() => source, scope)
        const retained = new Set(record.retained_ids)
        if (retained.size !== ids.size || record.items.some(item => !retained.has(item.id)))
          return deny(2, "source_unavailable")
        for (const item of record.items) {
          if (item.status === "in_progress" || item.status === "pending") return deny(1, "open", item.id)
          if (item.status === "failed") return deny(1, "failed", item.id)
        }
        const unverified = record.items.find(item => item.status === "completed" &&
          !attested(host, item, record, record.revision))
        if (unverified) return deny(1, "invalid_evidence", unverified.id)
        const [issue] = inspectTodos(record.items, { retained: record.retained_ids, record, claim: true })
        if (issue) return deny(1, issue.code, issue.id)
        if (tx.deliveryChecksPass(record.revision) !== true) return deny(2, "delivery_unconfirmed")
        if (tx.enqueue(text) !== true) return deny(2, "release_unconfirmed")
        return { status: 0, revision: record.revision }
      } finally { tx.close() }
    } catch (error) {
      return deny(2, reason(error))
    }
  }
  return { startTask, release }
}

function attested(host, item, record, revision) {
  if (!nonblank(item.evidence) || !Object.hasOwn(record.checks, item.evidence)) return false
  const { provider, session, task } = record
  const proof = host.readReceipt?.({ provider, session, task }, revision, item.evidence)
  return proof?.revision === revision && fields.every(field => proof[field] === record[field]) &&
    proof.item === item.id && isDeepStrictEqual(proof, record.checks[item.evidence])
}

export async function gateTool(scope, tool, args, read, report) {
  if (killSwitch()) return
  try {
    boundedInput(scope); boundedInput(args)
    if (!scopeKey(scope)) throw gateError("source_unavailable")
    const source = typeof read === "function" ? await waitFor(signal => read(scope, { signal })) : undefined
    if (killSwitch()) return
    const record = readRecord(() => source, scope)
    if (isTodoWrite(tool)) {
      const [problem] = inspectTodos(args?.todos, { previous: record.items, retained: record.retained_ids, record })
      const code = problem?.code ?? receiptProblem(args?.todos, record, record.revision + 1)
      if (code) { warn(code, report); return }
      return { revision: record.revision, todos: structuredClone(args.todos) }
    }
    if (!record.items.length) warn("empty_list", report)
    else if (!record.items.some((item) => item.status === "in_progress")) warn("no_active_todo", report)
  } catch (error) { warn(reason(error), report) }
}

// Only a constrained factual template bypasses completion diagnostics.
export function factualStatus(text) {
  return typeof text === "string" && text.trim().split(/\r?\n/).every(line =>
    /^(?:Проверка: \d+ пункт(?:а|ов)? открыт(?:о|ы)?[.!]?|Контрольная точка: \d+ пункт(?:а|ов)? открыт(?:о|ы)?[.!]?|Status: \d+ items? open[.!]?)$/i.test(line.trim()))
}

export async function setup(ctx) {
  const host = ctx.todoGate
  const report = message => { try { (host?.warn ?? console.warn)(message) } catch {} }
  const pending = new Map(), committed = new Map(), problems = new Map(), corrected = new Set()
  const verified = new Map(), conflicts = new Set()
  let off, generation = 0, requiresVerification = false, stopped = false, corrections = 0
  const disabled = () => {
    const now = killSwitch()
    if (off !== now) {
      generation++
      if (now || off === true) requiresVerification = true
      off = now
      verified.clear()
    }
    return stopped || now
  }
  disabled()
  const current = epoch => !disabled() && generation === epoch
  async function io(epoch, operation, timeoutMs) { return waitFor(operation, () => current(epoch), timeoutMs) }
  async function scopeOf(input, epoch) {
    boundedInput(input)
    const sessionID = input?.sessionID
    if (!nonblank(sessionID)) throw gateError("scope_mismatch")
    // Keep tool arguments and results outside the host's scope lookup.
    const metadata = { sessionID, id: input.id, binding: input.binding }
    const scope = await io(epoch, signal => host?.scopeOf?.(metadata, { signal }))
    if (!current(epoch)) throw gateError("gate_off")
    if (!scopeKey(scope)) throw gateError("source_unavailable")
    if (sessionID !== scope.session) throw gateError("scope_mismatch")
    return scope
  }
  async function recordOf(scope, epoch) {
    // Resolve and bind inside the protected handler, only after validating type.
    const reader = host?.read
    if (typeof reader !== "function") throw gateError("source_unavailable")
    const read = reader.bind(host)
    const source = await io(epoch, signal => read(scope, { signal }))
    if (!current(epoch)) throw gateError("gate_off")
    const record = readRecord(() => source, scope)
    if (requiresVerification && verified.get(scopeKey(scope)) !== epoch) {
      if (typeof host?.reverify !== "function") throw gateError("write_unconfirmed")
      const proof = await io(epoch, signal => host.reverify(scope, { generation: epoch, revision: record.revision, signal }))
      if (!current(epoch)) throw gateError("gate_off")
      if (!fields.every(field => proof?.[field] === scope[field]) || proof.generation !== epoch ||
          !Number.isSafeInteger(proof.revision) || proof.revision !== record.revision) throw gateError("write_unconfirmed")
      verified.set(scopeKey(scope), epoch)
    }
    return record
  }
  function callKey(scope, input) {
    if (!nonblank(input?.id)) throw gateError("source_unavailable")
    return JSON.stringify([scope.provider, scope.session, scope.task, input.id])
  }
  function issue(scope, code) {
    try {
      const key = scopeKey(scope)
      if (key) {
        let codes = problems.get(key)
        if (!codes) problems.set(key, codes = new Set())
        codes.add(code)
      }
    } catch {}
    warn(code, report)
  }
  async function blockers(scope, epoch) {
    const record = await recordOf(scope, epoch)
    if (!current(epoch)) throw gateError("gate_off")
    return [...(problems.get(scopeKey(scope)) ?? []), receiptProblem(record.items, record, record.revision),
      ...inspectTodos(record.items, { retained: record.retained_ids, record, claim: true })
        .map(item => `${item.content} [${item.code}]`)].filter(Boolean)
  }
  async function lookup(scope, input, epoch) {
    // readCall must durably return the original committed record for this exact
    // tuple/native ID, even after later commits. Current-head fallback is legacy.
    let source
    if (requiresVerification && verified.get(scopeKey(scope)) !== epoch) {
      await recordOf(scope, epoch)
      if (!current(epoch)) throw gateError("gate_off")
    }
    if (typeof host?.readCall === "function") {
      source = await io(epoch, signal => host.readCall(scope, input.id, { signal }))
      if (!current(epoch)) throw gateError("gate_off")
      if (source == null) return undefined
    } else {
      source = await recordOf(scope, epoch)
      if (!current(epoch)) throw gateError("gate_off")
      if (source.last_call?.id !== input.id) return undefined
    }
    const record = readRecord(() => source, scope)
    const prior = record.last_call
    if (!prior || !fields.every(field => prior[field] === scope[field]) || prior.id !== input.id ||
        !Number.isSafeInteger(prior.expected_revision) || prior.expected_revision + 1 !== record.revision ||
        !isDeepStrictEqual(prior.items, record.items) || receiptProblem(record.items, record, record.revision)) {
      throw gateError("write_unconfirmed")
    }
    return record
  }
  function matches(record, tool, todos) {
    return record.last_call.tool === tool && isDeepStrictEqual(record.items, todos)
  }
  function success(input, output, tool, todos) {
    return isTodoWrite(tool) && !input?.error && !output?.error && output?.status === "completed" &&
      isDeepStrictEqual(output.todos, todos)
  }
  // Hook registration is independent of the switch. The host owns the journal.
  const register = (target, name, handler) => waitFor(() => target.hook(name, handler), () => !stopped)
  const releaseHost = typeof host?.installCompletionGate === "function"
  if (releaseHost) {
    const handlers = completionHandlers(host, scope => {
      if (disabled()) return "gate_off"
      const key = scopeKey(scope)
      if (requiresVerification && verified.get(key) !== generation) return "write_unconfirmed"
      for (const write of pending.values()) if (scopeKey(write.scope) === key) return "write_unconfirmed"
      return problems.get(key)?.values().next().value
    })
    await waitFor(() => host.installCompletionGate(handlers), () => !stopped)
  }
  await register(ctx.session, "context", async event => {
    if (disabled()) return
    const epoch = generation
    try {
      const scope = await scopeOf(event, epoch)
      if (!current(epoch)) return
      const open = await blockers(scope, epoch)
      if (!current(epoch)) return
      event.system.push({ type: "text", text: LAW + (open.length ? `\nTODO BLOCKERS: ${open.join("; ")}` : "") })
    } catch (error) { warn(reason(error), report) }
  })
  if (typeof ctx.tool?.hook === "function") {
    await register(ctx.tool, "execute.before", async (input, output) => {
      if (disabled()) return
      const epoch = generation
      let scope
      try {
        scope = await scopeOf(input, epoch)
        if (!current(epoch)) return
        const tool = input?.tool ?? input?.name
        const args = output?.args ?? input?.args ?? input?.input
        boundedInput(args)
        if (!isTodoWrite(tool)) {
          const source = await recordOf(scope, epoch)
          if (!current(epoch)) return
          await io(epoch, () => gateTool(scope, tool, args, () => source, report))
          return
        }
        const key = callKey(scope, input)
        const existing = pending.get(key)
        const cached = committed.get(key)
        if (existing || cached) {
          if (existing ? existing.tool !== tool || !isDeepStrictEqual(existing.todos, args?.todos) : !matches(cached, tool, args?.todos)) {
            if (existing) existing.conflict = true
            conflicts.add(key)
            issue(scope, "call_conflict")
          }
          return
        }
        // Reserve the immutable payload before any journal await; never drop it
        // on a conflicting before or a diagnostic failure.
        const write = { tool, id: input.id, scope, todos: structuredClone(args?.todos), valid: false, generation: epoch }
        pending.set(key, write)
        const prior = await lookup(scope, input, epoch)
        if (!current(epoch)) return
        if (prior) {
          if (matches(prior, tool, args?.todos)) { committed.set(key, prior); pending.delete(key) }
          else { write.conflict = true; conflicts.add(key); issue(scope, "call_conflict") }
          return
        }
        const source = await recordOf(scope, epoch)
        if (!current(epoch)) return
        const proposal = await io(epoch, () => gateTool(scope, tool, args, () => source, report))
        if (!current(epoch)) return
        if (proposal) Object.assign(write, proposal, { valid: true })
        else issue(scope, "write_unconfirmed")
      } catch (error) {
        if (isTodoWrite(input?.tool ?? input?.name)) issue(scope, reason(error))
        else warn(reason(error), report)
      }
    })
    await register(ctx.tool, "execute.after", async (input, output) => {
      if (disabled()) return
      const epoch = generation
      let scope
      try {
        scope = await scopeOf(input, epoch)
        if (!current(epoch)) return
        const tool = input?.tool ?? input?.name
        if (!isTodoWrite(tool) && !nonblank(input?.id)) return
        const key = callKey(scope, input)
        if (!isTodoWrite(tool) && !pending.has(key) && !committed.has(key)) return
        boundedInput(output)
        const write = pending.get(key)
        if (write?.conflict || conflicts.has(key)) throw gateError("call_conflict")
        const cached = committed.get(key)
        if (cached) {
          if (!matches(cached, tool, output?.todos) || !success(input, output, tool, cached.items)) throw gateError("write_unconfirmed")
          // A cached result from before a switch change is not a new verification.
          if (requiresVerification) await recordOf(scope, epoch)
          if (!current(epoch)) return
          return cached
        }
        if (!success(input, output, tool, write?.todos ?? output?.todos) || (write && write.tool !== tool)) throw gateError("write_unconfirmed")
        if (write?.finishing) return await io(epoch, () => write.finishing, 8 * WAIT_TIMEOUT_MS)
        const finish = async () => {
          try {
            const prior = await lookup(scope, input, epoch)
            if (!current(epoch)) return
            if (prior) {
              if (!matches(prior, tool, output.todos)) throw gateError("write_unconfirmed")
              committed.set(key, prior)
              return prior
            }
            if (!write?.valid || write.generation !== epoch || write.conflict) throw gateError("write_unconfirmed")
            const before = await recordOf(scope, epoch)
            if (!current(epoch)) return
            if (before.revision !== write.revision) throw gateError("stale_revision")
            if (receiptProblem(write.todos, before, write.revision + 1)) throw gateError("invalid_evidence")
            if (releaseHost && write.todos.some(item => ["completed", "failed"].includes(item.status) &&
                !attested(host, item, before, write.revision + 1))) throw gateError("invalid_evidence")
            if (typeof host?.write !== "function" || write.conflict) throw gateError("write_unconfirmed")
            const request = { ...scope, id: write.id, tool, expected_revision: write.revision,
              switch_generation: epoch, items: structuredClone(write.todos) }
            boundedInput(request)
            if (!current(epoch) || write.conflict) throw gateError("write_unconfirmed")
            // Host must atomically CAS both revision and switch_generation, reject
            // aborted writes, and persist the result indexed by tuple/native ID.
            let result
            try { result = await io(epoch, signal => host.write(scope, request, { signal })) }
            catch (error) {
              if (["timeout", "gate_off"].includes(reason(error))) throw gateError("write_unconfirmed")
            }
            if (!current(epoch)) return
            const record = await lookup(scope, input, epoch)
            if (!current(epoch)) return
            if (!record || record.revision !== write.revision + 1 || !isDeepStrictEqual(record.items, write.todos) ||
                !isDeepStrictEqual(record.last_call, request) || write.conflict ||
                (result !== undefined && (!Number.isSafeInteger(result.revision) || result.revision !== record.revision))) throw gateError("write_unconfirmed")
            committed.set(key, record)
            pending.delete(key)
            return record
          } catch (error) { issue(scope, reason(error)) }
        }
        if (write) { write.finishing = finish(); return await io(epoch, () => write.finishing, 8 * WAIT_TIMEOUT_MS) }
        return await io(epoch, finish, 8 * WAIT_TIMEOUT_MS)
      } catch (error) { issue(scope, reason(error)) }
    })
  }
  if (!host) warn("host_binding_unavailable", report)
  let controller = new AbortController()
  void (async () => {
    let iterator, subscriptionOff, idleWarned = false
    try {
      while (!stopped) {
        if (!iterator) {
          controller = new AbortController()
          subscriptionOff = killSwitch()
          iterator = ctx.event.subscribe({ types: EVENT_TYPES, signal: controller.signal })[Symbol.asyncIterator]()
        }
        let next
        try {
          next = await waitFor(signal => {
            // Cancel the actual subscription, not merely the observation of next().
            signal.addEventListener("abort", () => controller.abort(), { once: true })
            return iterator.next()
          }, () => !stopped && killSwitch() === subscriptionOff)
        } catch (error) {
          const code = reason(error)
          controller.abort()
          iterator = undefined
          if (code !== "timeout" && code !== "gate_off") throw error
          if (code === "timeout" && !idleWarned) { warn("timeout", report); idleWarned = true }
          continue
        }
        idleWarned = false
        if (next.done) break
        const event = next.value
        if (disabled()) continue
        const epoch = generation
        try {
          if (event.type === "session.message") continue
          const scope = await scopeOf(event, epoch)
          if (!current(epoch)) continue
          if (event.type === "session.execution.failed" && nonblank(event.id)) {
            const write = pending.get(callKey(scope, event))
            if (write) { write.valid = false; issue(scope, "write_failed") }
          }
          const messages = await io(epoch, signal => ctx.session.context({ sessionID: scope.session, signal }))
          if (!current(epoch)) continue
          const last = messages.filter(item => item.info?.role === "assistant").at(-1)
          const text = last?.parts?.filter(part => part.type === "text").map(part => part.text).join("") ?? ""
          if (factualStatus(text) || (!claimsDone(text) && !hasTechnicalLines(text))) continue
          const messageID = last?.info?.id
          if (!nonblank(messageID)) { warn("source_unavailable", report); continue }
          const messageKey = JSON.stringify([scopeKey(scope), messageID])
          if (corrected.has(messageKey) || corrections >= MAX_CORRECTIONS) continue
          const open = await blockers(scope, epoch)
          if (!current(epoch)) continue
          if (!open.length && !hasTechnicalLines(text)) continue
          // Reserve before awaiting prompt; failure never permits a duplicate.
          corrected.add(messageKey); corrections++
          await io(epoch, signal => ctx.session.prompt({ sessionID: scope.session, signal,
            text: hasTechnicalLines(text) ? TECHNICAL_CORRECTION : CORRECTION.replace("<list>", () => open.join("; ")) }))
        } catch (error) { warn(reason(error), report) }
      }
    } catch (error) { if (!stopped) warn(reason(error), report) }
    finally { controller.abort() }
  })()
  return () => { stopped = true; controller.abort(); return killSwitch() }
}

export default { id: "todo-gate", setup }
