import test from "node:test"
import assert from "node:assert/strict"
import { gateTool, setup, WAIT_TIMEOUT_MS, MAX_INPUT_BYTES, NEED_LIST, NO_ACTIVE_TODO } from "./index.js"

const warnings = []
const report = (message) => warnings.push(message)
async function denied(run, pattern) {
  warnings.length = 0
  assert.equal(await run(), undefined)
  assert.match(warnings.join("\n"), /TODO-GATE: WARN/)
  assert.match(warnings.join("\n"), pattern)
}
async function allowed(run) { await assert.doesNotReject(async () => { await run() }) }

const scope = { provider: "opencode", session: "session", task: "task" }
const active = { id: "T1", content: "Run check", status: "in_progress" }
const completed = { ...active, status: "completed", evidence: "E1" }
const failed = { ...active, status: "failed", evidence: "F1" }
const record = {
  ...scope, revision: 1, claim_revision: 1, retained_ids: ["T1"], items: [active],
  targets: { T1: "check", T2: "check", T3: "unrelated" },
  checks: {
    E1: { ...scope, revision: 2, item: "T1", target: "check", check: "suite", result: "exit 0", outcome: "pass" },
    F1: { ...scope, revision: 2, item: "T1", target: "check", check: "suite", result: "exit 1", outcome: "fail" },
  },
}

function write(todos, source = record, tool = "todowrite") {
  return gateTool(scope, tool, { todos }, () => source, report)
}

test("both write aliases warn on missing or unverified closure evidence", async () => {
  for (const tool of ["todowrite", "todo-write"]) {
    for (const evidence of [undefined, null, "   "]) {
      await denied(() => write([{ ...completed, evidence }], record, tool), /missing_evidence/)
    }
    for (const evidence of ["missing", "F1"]) {
      await denied(() => write([{ ...completed, evidence }], record, tool), /invalid_evidence/)
    }
    await denied(() => write([completed], { ...record, targets: { T1: "changed" } }, tool), /invalid_evidence/)
    assert.deepEqual(await write([completed], record, tool), { revision: 1, todos: [completed] })
  }
})

test("empty, dropped, duplicate and malformed entries warn without veto", async () => {
  await denied(() => write([]), /empty_list/)
  await denied(() => write([{ ...active, id: "T2" }]), /dropped_item/)
  await denied(() => write([active, active]), /duplicate_id/)
  await denied(() => write([{ ...active, id: " " }]), /invalid_item/)
  await denied(() => write([{ ...active, status: "pending" }]), /pending/)
  await denied(() => write([{ ...active, status: "done" }]), /invalid_status/)
})

test("cancellation requires a reason and a distinct, same-target replacement", async () => {
  const cancelled = { ...active, status: "cancelled", reason: "Superseded", replacement_id: "T2" }
  const replacement = { ...active, id: "T2" }
  await denied(() => write([{ ...cancelled, reason: " " }, replacement]), /missing_reason/)
  for (const replacement_id of [undefined, "T1", "absent", "T3"]) {
    await denied(() => write([{ ...cancelled, replacement_id }, replacement, { ...active, id: "T3" }]), /invalid_replacement/)
  }
  const cycle = { ...cancelled, id: "T2", replacement_id: "T1" }
  await denied(() => write([cancelled, cycle], { ...record, items: [active, replacement] }), /invalid_replacement/)
  await allowed(() => write([cancelled, replacement]))
  await denied(() => write([active, replacement], { ...record, items: [cancelled, replacement] }), /invalid_transition/)
})

test("new and failed items must pass through in_progress before closure", async () => {
  const initial = { ...record, revision: 0, claim_revision: 0, retained_ids: [], items: [] }
  await denied(() => write([completed], initial), /invalid_transition/)
  await allowed(() => write([active], initial))
  await allowed(() => write([failed]))
  const previous = { ...record, items: [failed] }
  await denied(() => write([completed], previous), /invalid_transition/)
  await denied(() => write([{ ...active, evidence: "F1" }], previous), /unexpected_evidence/)
  await allowed(() => write([active], previous))
})

test("missing, malformed, stale and foreign sources warn and allow", async () => {
  await denied(() => gateTool(scope, "edit", {}, undefined, report), /source_unavailable/)
  await denied(() => write([active], { ...record, checks: null }), /source_unavailable/)
  await denied(() => write([active], { ...record, claim_revision: 0 }), /stale_revision/)
  for (const field of ["provider", "session", "task"]) {
    await denied(() => write([active], { ...record, [field]: "other" }), /scope_mismatch/)
  }
})

test("inactive and empty roadmaps warn while edits and shell execution remain allowed", async () => {
  const initial = { ...record, revision: 0, claim_revision: 0, retained_ids: [], items: [] }
  await denied(() => gateTool(scope, "read", {}, () => initial, report), /empty_list/)
  await allowed(() => gateTool(scope, "edit", {}, () => record, report))
  const closed = { ...record, items: [completed] }
  const read = () => closed
  await allowed(() => gateTool(scope, "read", {}, read, report))
  await allowed(() => gateTool(scope, "shell", { command: "cd /tmp && sed -n '1,5p' f | cut -c1-10" }, read, report))
  await denied(() => gateTool(scope, "shell", { command: "sed -i 's/a/b/' f" }, read, report), /no_active_todo/)
  await denied(() => gateTool(scope, "edit", {}, read, report), /no_active_todo/)
})

// C3 D01 roadmap: R1 inventoried; R2 plugin waits bounded, CLI excluded;
// R3 tool timeout allows execution / writer remains unconfirmed, CLI excluded;
// R4 plugin fixtures below, CLI fixtures require changes outside the allowlist;
// R5 verified: full suite tests=42 pass=42 fail=0;
// R6 partial / exit 1: unbounded_awaits=3 (the excluded CLI paths below).
// Unresolved: bin/todo-gate legacy json.load(sys.stdin), claim json.load(fd 3),
// bin/answer-guard subprocess.run without timeout. Do not count these as fixed.

const never = () => new Promise(() => {})
function watchdog(promise, ms = 3 * WAIT_TIMEOUT_MS) {
  let timer
  return Promise.race([promise, new Promise((_, reject) => {
    timer = setTimeout(() => reject(Error("fixture deadline exceeded")), ms)
  })]).finally(() => clearTimeout(timer))
}

async function timeoutFixture(t) {
  const hooks = new Map(), messages = [], signals = []
  const snapshot = structuredClone(record)
  let writes = 0
  const ctx = {
    todoGate: {
      scopeOf: () => scope,
      read: () => structuredClone(snapshot),
      readCall: () => undefined,
      reverify: (_, request) => ({ ...scope, generation: request.generation, revision: snapshot.revision }),
      write: () => { writes++; return never() },
      warn: message => messages.push(message),
    },
    session: {
      hook: (name, handler) => { hooks.set(name, handler) },
      context: () => [{ info: { role: "assistant", id: "D01-message" }, parts: [{ type: "text", text: "Done" }] }],
      prompt: () => undefined,
    },
    tool: { hook: (name, handler) => { hooks.set(name, handler) } },
    event: { subscribe: () => ({ [Symbol.asyncIterator]: () => ({ next: () => ({ done: true }) }) }) },
  }
  const input = { id: "D01-call", sessionID: scope.session, tool: "todowrite" }
  const f = { ctx, hooks, messages, signals, snapshot, input,
    get writes() { return writes },
    stall(target, method) {
      target[method] = (...args) => { signals.push(args.at(-1).signal); return never() }
    },
    async start() { const stop = await setup(ctx); t.after(stop); return stop },
    before: () => hooks.get("execute.before")(input, { args: { todos: [active] } }),
    after: () => hooks.get("execute.after")(input, { status: "completed", todos: [active] }),
  }
  return f
}

for (const method of ["scopeOf", "read", "readCall", "write"]) {
  test(`C3 D01 ${method}: deadline aborts I/O, warns and ALLOWs the tool`, async t => {
    const f = await timeoutFixture(t)
    await f.start()
    if (method === "write") await f.before()
    f.stall(f.ctx.todoGate, method)
    assert.equal(await watchdog(method === "write" ? f.after() : f.before()), undefined)
    assert.equal(f.signals[0].aborted, true)
    assert.match(f.messages.join(), method === "write" ? /WARN reason=write_unconfirmed/ : /WARN reason=timeout/)
    assert.equal(f.snapshot.revision, 1)
    assert.equal(f.writes, 0)
    if (method === "write") {
      const event = { sessionID: scope.session, system: [] }
      await f.hooks.get("context")(event)
      assert.match(event.system[0].text, /write_unconfirmed/)
    }
  })
}

test("C3 D01 reverify: deadline aborts and allows the tool", async t => {
  const old = process.env.TODO_GATE_OFF
  t.after(() => { if (old === undefined) delete process.env.TODO_GATE_OFF; else process.env.TODO_GATE_OFF = old })
  process.env.TODO_GATE_OFF = "1"
  const f = await timeoutFixture(t)
  await f.start()
  delete process.env.TODO_GATE_OFF
  f.stall(f.ctx.todoGate, "reverify")
  assert.equal(await watchdog(f.before()), undefined)
  assert.equal(f.signals[0].aborted, true)
  assert.match(f.messages.join(), /WARN reason=timeout/)
  assert.equal(f.writes, 0)
})

for (const method of ["context", "prompt"]) {
  test(`C3 D01 event ${method}: deadline aborts the host request`, async t => {
    const f = await timeoutFixture(t)
    let next = 0, ended
    const end = new Promise(resolve => { ended = resolve })
    f.ctx.event.subscribe = () => ({ [Symbol.asyncIterator]: () => ({ next: () => {
      if (next++ === 0) return { value: { type: "session.idle", sessionID: scope.session } }
      ended(); return { done: true }
    } }) })
    f.stall(f.ctx.session, method)
    await f.start()
    await watchdog(end)
    assert.equal(f.signals[0].aborted, true)
    assert.match(f.messages.join(), /WARN reason=timeout/)
  })
}

test("C3 D01 hook registration: deadline rejects setup rather than hanging", async t => {
  const f = await timeoutFixture(t)
  f.ctx.tool.hook = never
  await assert.rejects(watchdog(f.start()), error => error.code === "timeout")
})

for (const mode of ["timeout", "switch"]) {
  test(`C3 D01 event-next ${mode}: cancels the subscription mid-wait`, async t => {
    const old = process.env.TODO_GATE_OFF
    t.after(() => { if (old === undefined) delete process.env.TODO_GATE_OFF; else process.env.TODO_GATE_OFF = old })
    delete process.env.TODO_GATE_OFF
    const f = await timeoutFixture(t)
    let entered, cancelled
    const entry = new Promise(resolve => { entered = resolve })
    const cancellation = new Promise(resolve => { cancelled = resolve })
    let subscriptions = 0, signal
    f.ctx.event.subscribe = options => {
      if (subscriptions++ > 0) return { [Symbol.asyncIterator]: () => ({ next: () => ({ done: true }) }) }
      signal = options.signal
      signal.addEventListener("abort", cancelled, { once: true })
      return { [Symbol.asyncIterator]: () => ({ next: () => { entered(); return never() } }) }
    }
    await f.start()
    await watchdog(entry)
    if (mode === "switch") process.env.TODO_GATE_OFF = "1"
    await watchdog(cancellation, mode === "switch" ? WAIT_TIMEOUT_MS / 2 : 3 * WAIT_TIMEOUT_MS)
    assert.equal(signal.aborted, true)
    if (mode === "timeout") assert.match(f.messages.join(), /WARN reason=timeout/)
  })
}

test("C3 D01 event-next: oversized input is capped and cancels subscription", async t => {
  const f = await timeoutFixture(t)
  let signal, ended
  const end = new Promise(resolve => { ended = resolve })
  f.ctx.event.subscribe = options => {
    signal = options.signal
    signal.addEventListener("abort", ended, { once: true })
    return { [Symbol.asyncIterator]: () => ({ next: () => ({ value: "x".repeat(MAX_INPUT_BYTES + 1) }) }) }
  }
  await f.start()
  await watchdog(end)
  assert.equal(signal.aborted, true)
  assert.match(f.messages.join(), /WARN reason=input_too_large/)
})
