import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import { setup, gateTool, killSwitch, WAIT_TIMEOUT_MS, MAX_INPUT_BYTES, MAX_CORRECTIONS } from "./index.js"

const scope = { provider: "opencode", session: "native-session", task: "task" }
const active = { id: "T1", content: "Run suite", status: "in_progress" }
const done = { ...active, status: "completed", evidence: "E1" }
const base = () => ({ ...scope, revision: 1, claim_revision: 1, items: [active], retained_ids: ["T1"],
  targets: { T1: "suite", T2: "suite" }, checks: { E1: { ...scope, revision: 2, item: "T1", target: "suite", check: "test", result: "exit 0", outcome: "pass" },
    E2: { ...scope, revision: 2, item: "T2", target: "suite", check: "test", result: "exit 0", outcome: "pass" } } })

async function fixture(t, options = {}) {
  const hooks = new Map(), warnings = [], prompts = []
  const counts = { scope: 0, read: 0, write: 0 }
  let record = base(), text = "status", consume, finish
  const queue = [], calls = new Map()
  const ended = new Promise(resolve => { finish = resolve })
  const ctx = {
    todoGate: {
      async scopeOf(input) { counts.scope++; if (options.bindingError) throw Error("binding"); return input.binding },
      async read() { counts.read++; if (options.readError) throw Error("read"); return structuredClone(record) },
      warn(message) { warnings.push(message) },
      async readCall(binding, id) { return structuredClone(calls.get(JSON.stringify([binding.provider, binding.session, binding.task, id]))) },
      async reverify(binding, request) { return { ...binding, generation: request.generation, revision: record.revision } },
      async write(binding, request) {
        counts.write++
        if (options.writerError) throw Error("writer")
        assert.deepEqual(binding, scope)
        assert.equal(record.revision, request.expected_revision)
        record = { ...record, revision: record.revision + 1, claim_revision: record.revision + 1,
          items: structuredClone(request.items), retained_ids: request.items.map(x => x.id), last_call: structuredClone(request) }
        if (options.wrongReadback) record.items = [active]
        calls.set(JSON.stringify([binding.provider, binding.session, binding.task, request.id]), structuredClone(record))
        if (options.lostResponse) throw Error("lost response")
        return { revision: record.revision }
      },
    },
    session: {
      async hook(name, cb) { hooks.set(name, cb) },
      async context() { return [{ info: { role: "assistant", id: options.messageID ?? "answer-1" }, parts: [{ type: "text", text }] }] },
      async prompt(p) { prompts.push(p) },
    },
    tool: { async hook(name, cb) { hooks.set(name, cb) } },
    event: { async *subscribe() {
      while (true) {
        if (!queue.length) await new Promise(resolve => { consume = resolve })
        const event = queue.shift()
        if (!event) break
        yield event
      }
      finish()
    } },
  }
  const f = { ctx, counts, warnings, prompts, options,
    get record() { return record }, set record(value) { record = value },
    input(id = "native-id", tool = "todowrite", binding = scope) { return { id, sessionID: binding?.session, tool, binding } },
    async before(input = f.input(), todos = [done]) { return hooks.get("execute.before")(input, { args: { todos } }) },
    async after(input = f.input(), output = { status: "completed", todos: [done] }) { return hooks.get("execute.after")(input, output) },
    async context(input = f.input()) { const event = { ...input, system: [] }; await hooks.get("context")(event); return event.system },
    async events(events, answer = "status") { text = answer; queue.push(...events, null); consume?.(); await ended },
    async start() { const stop = await setup(ctx); t.after(stop); return stop },
  }
  if (!options.defer) await f.start()
  t.after(() => { queue.push(null); consume?.() })
  return f
}

test("F1/F9 missing, unreadable and malformed sources allow all tools without changing arguments", async t => {
  for (const defect of ["binding", "reader", "record", "throw", "bindingThrow", "checks", "items", "retained", "revision", "shape"]) {
    const f = await fixture(t, { defer: true, readError: defect === "throw", bindingError: defect === "bindingThrow" })
    if (defect === "reader") delete f.ctx.todoGate.read
    if (defect === "record") f.record = undefined
    if (defect === "checks") f.record.checks = null
    if (defect === "items") f.record.items = null
    if (defect === "retained") f.record.retained_ids = ["missing"]
    if (defect === "revision") f.record.revision = -1
    if (defect === "shape") f.record = []
    await f.start()
    for (const tool of ["shell", "read", "edit", "todowrite", "todo-write"]) {
      const input = f.input(tool, tool, defect === "binding" ? undefined : scope)
      if (defect === "binding") input.binding = undefined
      const original = structuredClone(input)
      await f.before(input)
      await f.after(input)
      assert.deepEqual(input, original)
    }
    assert.ok(f.warnings.some(x => x.includes("WARN")), defect)
    assert.equal(f.counts.write, 0)
    await f.events([{ ...f.input(), type: "session.idle" }], "status: source unavailable")
    assert.equal(f.prompts.length, 0)
  }
})

test("F2 foreign tuples and native session mismatches never use foreign contents", async t => {
  for (const field of ["provider", "session", "task", "native"]) {
    const f = await fixture(t)
    const original = structuredClone(f.record)
    if (field !== "native") f.record[field] = "FOREIGN_SECRET"
    const input = f.input()
    if (field === "native") input.sessionID = "other"
    await f.before(input); await f.after(input)
    assert.equal(f.counts.write, 0)
    assert.match(f.warnings.join(), /scope_mismatch/)
    assert.doesNotMatch(f.warnings.join(), /FOREIGN_SECRET/)
    if (field === "native") assert.deepEqual(f.record, original)
  }
})

test("F4/F11 both aliases commit exactly once despite duplicate and foreign callbacks and reload", async t => {
  for (const tool of ["todowrite", "todo-write"]) {
    const f = await fixture(t)
    const input = f.input("call-1", tool)
    await Promise.all([f.before(input), f.before(input)])
    await f.after(f.input("foreign", tool))
    assert.equal(f.counts.write, 0)
    await Promise.all([f.after(input), f.after(input)])
    await f.after(input); await f.before(input); await f.after(input)
    assert.equal(f.record.revision, 2)
    assert.equal(f.counts.write, 1)
    assert.deepEqual(f.record.items, [done])
    const snapshot = structuredClone(f.record)
    const stop = await setup(f.ctx); t.after(stop)
    await f.after(input)
    await f.before(input); await f.after(input)
    assert.deepEqual(f.record, snapshot)
    assert.equal(f.counts.write, 1)
    assert.equal((await f.context()).length, 1)
  }
})

test("F5 stale base and stale source warn while repair tools remain available", async t => {
  const f = await fixture(t)
  await f.before()
  f.record.revision = f.record.claim_revision = 2
  await f.after()
  assert.equal(f.counts.write, 0)
  assert.match(f.warnings.join(), /stale_revision/)
  f.record.claim_revision = 1
  await f.before(f.input("repair", "edit"))
  assert.equal(f.record.revision, 2)
})

test("F7 env and sentinel short circuit setup and every callback before source access", async t => {
  const old = process.env.TODO_GATE_OFF
  t.after(() => { if (old === undefined) delete process.env.TODO_GATE_OFF; else process.env.TODO_GATE_OFF = old })
  for (const mode of ["env", "sentinel", "both", "unknown"]) {
    delete process.env.TODO_GATE_OFF
    const f = await fixture(t)
    await f.before()
    let statCalls = 0
    const mock = t.mock.method(fs, "statSync", () => { statCalls++; if (mode === "unknown") throw Object.assign(Error(), { code: "EACCES" }); return {} })
    if (mode === "env" || mode === "both") process.env.TODO_GATE_OFF = "1"
    Object.keys(f.counts).forEach(k => { f.counts[k] = 0 })
    assert.equal(killSwitch(), true)
    await f.before(); await f.after(); await f.context()
    await f.events([{ ...f.input(), type: "session.idle" }], "Done")
    assert.deepEqual(f.counts, { scope: 0, read: 0, write: 0 })
    assert.equal(f.prompts.length, 0)
    if (mode === "env" || mode === "both") assert.equal(statCalls, 0)
    mock.mock.restore()
    if (mode === "sentinel") {
      await f.after()
      assert.equal(f.counts.write, 0)
    }
    if (mode === "env" || mode === "both") {
      await gateTool(scope, "edit", {}, () => { throw Error("must not read") })
      const disabled = await fixture(t)
      assert.deepEqual(disabled.counts, { scope: 0, read: 0, write: 0 })
    }
  }
})

test("F8 failed, ambiguous, wrong payload, missing native ID and writer/read failures do not veto", async t => {
  for (const mode of ["failed", "missingStatus", "payload", "id", "writerError", "wrongReadback", "readError", "missingWriter"]) {
    const f = await fixture(t, { [mode]: mode !== "readError" })
    if (mode === "missingWriter") delete f.ctx.todoGate.write
    const input = f.input()
    if (mode === "id") { delete input.id; input.callID = "legacy" }
    await f.before(input)
    if (mode === "readError") f.options.readError = true
    let output = { status: "completed", todos: [done] }
    if (mode === "failed") output.status = "failed"
    if (mode === "missingStatus") delete output.status
    if (mode === "payload") output.todos = [active]
    await f.after(input, output)
    await f.before(f.input("repair", "edit"))
    assert.ok(f.warnings.length, mode)
    assert.ok(f.counts.write <= (mode === "wrongReadback" || mode === "writerError" ? 1 : 0), mode)
  }
})

test("F11 lost writer response reconciles by exact durable call key", async t => {
  const f = await fixture(t, { lostResponse: true })
  await f.before(); await f.after(); await f.after()
  assert.equal(f.record.revision, 2)
  assert.equal(f.counts.write, 1)
  assert.deepEqual(f.record.items, [done])
})

test("F11 valid cancellation replacement commits and reload reads host state", async t => {
  const f = await fixture(t)
  f.record.items.push({ ...active, id: "T2" }); f.record.retained_ids.push("T2")
  const todos = [{ ...active, status: "cancelled", reason: "superseded", replacement_id: "T2" }, { ...done, id: "T2", evidence: "E2" }]
  await f.before(f.input(), todos)
  await f.after(f.input(), { status: "completed", todos })
  assert.equal(f.counts.write, 1)
  const stop = await setup(f.ctx); t.after(stop)
  const context = await f.context()
  assert.doesNotMatch(context[0].text, /TODO BLOCKERS/)
})

test("F9 legacy tool input shapes warn and allow without mutation or commit", async t => {
  const f = await fixture(t)
  for (const input of [null, [], { ...f.input(), tool: 7 }, { ...f.input(), input: null }, { ...f.input(), state: [] }]) {
    const original = structuredClone(input)
    await f.before(input, undefined)
    assert.deepEqual(input, original)
  }
  await f.before(f.input("empty"), [])
  assert.match(f.warnings.join(), /empty_list/)
  assert.equal(f.counts.write, 0)
})

test("empty initialized host journal allows pwd, read, edit and first roadmap", async t => {
  const f = await fixture(t)
  Object.assign(f.record, { revision: 0, claim_revision: 0, items: [], retained_ids: [] })
  for (const tool of ["shell", "read", "edit"]) await f.before(f.input(tool, tool))
  assert.match(f.warnings.join(), /empty_list/)
  await f.before(f.input(), [active])
  await f.after(f.input(), { status: "completed", todos: [active] })
  assert.equal(f.record.revision, 1)
  assert.equal(f.counts.write, 1)
})

test("F4 stale failure events cannot discard another pending native call", async t => {
  const f = await fixture(t)
  await f.before()
  await f.events([{ ...f.input("foreign"), type: "session.execution.failed" }])
  await f.after()
  assert.equal(f.counts.write, 1)
})

test("unconfirmed host readback never becomes a positive local commit receipt", async t => {
  const f = await fixture(t)
  const writer = f.ctx.todoGate.write
  f.ctx.todoGate.write = async (...args) => { const result = await writer(...args); delete f.record.last_call; f.ctx.todoGate.readCall = undefined; return result }
  await f.before(); await f.after()
  assert.match(f.warnings.join(), /write_unconfirmed/)
  assert.match((await f.context())[0].text, /write_unconfirmed/)
})

// C2 regression fixtures: every named review defect has executable coverage.
test("D01 plugin scope, read, write, readCall, context, prompt and registration waits are bounded", async t => {
  const never = () => new Promise(() => {})
  for (const method of ["scopeOf", "read", "readCall", "write"]) {
    const f = await fixture(t)
    if (method === "write") await f.before()
    let signal
    f.ctx.todoGate[method] = (...args) => { signal = args.at(-1).signal; return never() }
    const started = Date.now()
    if (method === "write") await f.after()
    else await f.before()
    assert.ok(Date.now() - started < 4 * WAIT_TIMEOUT_MS, method)
    assert.equal(signal.aborted, true, method)
    assert.match(f.warnings.join(), method === "write" ? /write_unconfirmed/ : /timeout/, method)
    assert.equal(f.counts.write, 0)
    assert.equal(f.record.revision, 1)
    if (method === "write") assert.match((await f.context())[0].text, /write_unconfirmed/)
  }
  for (const method of ["context", "prompt"]) {
    const f = await fixture(t)
    f.ctx.session[method] = never
    await f.events([{ ...f.input(), type: "session.idle" }], "Done")
    assert.match(f.warnings.join(), /timeout/, method)
  }
  const f = await fixture(t, { defer: true })
  f.ctx.tool.hook = never
  await assert.rejects(f.start(), error => error.code === "timeout")
})

test("D01 plugin size limits reject oversized scope, proposal, source and after output without a commit", async t => {
  for (const site of ["scope", "proposal", "source", "after"]) {
    const f = await fixture(t)
    const input = f.input()
    const large = "x".repeat(MAX_INPUT_BYTES + 1)
    if (site === "after") await f.before()
    if (site === "scope") input.extra = large
    if (site === "source") f.record.extra = large
    if (site === "after") await f.after(input, { status: "completed", todos: [done], extra: large })
    else await f.before(input, site === "proposal" ? [{ ...done, content: large }] : [done])
    assert.match(f.warnings.join(), /input_too_large/, site)
    assert.equal(f.counts.write, 0)
  }
})

test("D02 malformed diagnostic errors and readers never reject a tool callback", async t => {
  const evil = new Proxy({}, { get() { throw Error("getter") } })
  for (const thrown of [{ message: Symbol("message") }, { code: Symbol("code") }, evil, null, "error", { get code() { throw Error("code") } }]) {
    const f = await fixture(t)
    f.ctx.todoGate.read = () => { throw thrown }
    for (const tool of ["read", "todowrite"]) {
      await assert.doesNotReject(() => f.before(f.input("id", tool)))
      await assert.doesNotReject(() => f.after(f.input("id", tool)))
    }
    assert.match(f.warnings.join(), /source_unavailable/)
    assert.equal(f.counts.write, 0)
  }
  for (const reader of [7, {}, { bind() { throw Error("bind") } }]) {
    const f = await fixture(t, { defer: true })
    f.ctx.todoGate.read = reader
    await f.start()
    await f.before(); await f.after()
    assert.match(f.warnings.join(), /source_unavailable/)
    assert.equal(f.counts.write, 0)
  }
  const f = await fixture(t)
  Object.defineProperty(f.ctx.todoGate, "read", { get() { throw Error("reader getter") } })
  await assert.doesNotReject(() => f.before())
  assert.match(f.warnings.join(), /source_unavailable/)
})

test("D04 startup while off registers hooks; off requires host re-verification and old writes cannot cross generations", async t => {
  const old = process.env.TODO_GATE_OFF
  t.after(() => { if (old === undefined) delete process.env.TODO_GATE_OFF; else process.env.TODO_GATE_OFF = old })
  process.env.TODO_GATE_OFF = "1"
  const f = await fixture(t)
  await f.before(); await f.after(); await f.context()
  assert.deepEqual(f.counts, { scope: 0, read: 0, write: 0 })
  delete process.env.TODO_GATE_OFF
  const reverify = f.ctx.todoGate.reverify
  delete f.ctx.todoGate.reverify
  await f.before()
  assert.match(f.warnings.join(), /write_unconfirmed/)
  assert.equal(f.counts.write, 0)
  f.ctx.todoGate.reverify = reverify
  await f.before(f.input("fresh")); await f.after(f.input("fresh"))
  assert.equal(f.counts.write, 1)
  assert.ok(Number.isSafeInteger(f.record.last_call.switch_generation))

  const g = await fixture(t)
  await g.before()
  process.env.TODO_GATE_OFF = "1"
  await g.context()
  delete process.env.TODO_GATE_OFF
  await g.after()
  assert.equal(g.counts.write, 0)
  assert.match(g.warnings.join(), /write_unconfirmed/)
})

test("D04 switching off during any host await prevents the subsequent journal or prompt side effect", async t => {
  const old = process.env.TODO_GATE_OFF
  t.after(() => { if (old === undefined) delete process.env.TODO_GATE_OFF; else process.env.TODO_GATE_OFF = old })
  for (const site of ["scopeOf", "read", "readCall", "prewriteRead", "context"]) {
    delete process.env.TODO_GATE_OFF
    const f = await fixture(t)
    if (site === "prewriteRead") await f.before()
    const target = site === "context" ? f.ctx.session : f.ctx.todoGate
    const method = site === "prewriteRead" ? "read" : site
    const original = target[method]
    target[method] = async (...args) => {
      const value = await original(...args)
      process.env.TODO_GATE_OFF = "1"
      return value
    }
    if (site === "context") await f.events([{ ...f.input(), type: "session.idle" }], "Done")
    else if (site === "prewriteRead") await f.after()
    else await f.before()
    assert.equal(f.counts.write, 0, site)
    assert.equal(f.prompts.length, 0, site)
  }
})

test("D09 receipts must match the full tuple and the strict integer committed revision before writing", async t => {
  for (const [field, value] of [["provider", "other"], ["session", "other"], ["task", "other"],
    ["revision", true], ["revision", "2"], ["revision", 1], ["revision", 2.5], ["revision", undefined]]) {
    const f = await fixture(t)
    f.record.checks.E1[field] = value
    await f.before(); await f.after()
    assert.equal(f.counts.write, 0, `${field}=${value}`)
    assert.match(f.warnings.join(), /invalid_evidence/)
  }
  const f = await fixture(t)
  await f.before()
  f.record.checks.E1.session = "other"
  await f.after()
  assert.equal(f.counts.write, 0)
  const g = await fixture(t)
  await g.before(); await g.after()
  assert.equal(g.counts.write, 1)
})

test("D12 a conflicting duplicate before retains the original payload and blocks both after payloads", async t => {
  const f = await fixture(t)
  await f.before()
  await f.before(f.input(), [active])
  await f.after()
  await f.after(f.input(), { status: "completed", todos: [active] })
  // Repeating the original does not erase the conflict.
  await f.before(); await f.after()
  assert.equal(f.counts.write, 0)
  assert.equal(f.record.revision, 1)
  assert.match((await f.context())[0].text, /call_conflict/)
})

test("D12 after replay validates status, name, tuple and payload, including historical calls after reload", async t => {
  const f = await fixture(t)
  const first = f.input("first")
  await f.before(first)
  const original = await f.after(first)
  const second = f.input("second")
  await f.before(second, [active]); await f.after(second, { status: "completed", todos: [active] })
  assert.equal(f.record.revision, 3)
  assert.equal(f.counts.write, 2)
  for (const reload of [false, true]) {
    if (reload) { const stop = await setup(f.ctx); t.after(stop) }
    assert.deepEqual(await f.after(first), original)
    await f.before(first)
    assert.deepEqual(await f.after(first), original)
    assert.equal(await f.after(first, { status: "failed", todos: [done] }), undefined)
    assert.equal(await f.after(first, { status: "completed", todos: [active] }), undefined)
    assert.equal(await f.after({ ...first, tool: "read" }), undefined)
    for (const field of ["provider", "session", "task"]) {
      const foreign = f.input("first", "todowrite", { ...scope, [field]: "foreign" })
      assert.equal(await f.after(foreign), undefined)
    }
  }
  assert.equal(f.counts.write, 2)
  assert.equal(f.record.revision, 3)
})

test("D14 factual status bypasses journal reads; each message is corrected at most once and the loop caps prompts", async t => {
  const f = await fixture(t, { readError: true })
  await f.events([{ ...f.input(), type: "session.idle" }], "Проверка: 1 пункт открыт")
  assert.equal(f.counts.read, 0)
  assert.equal(f.prompts.length, 0)
  const g = await fixture(t)
  await g.events(Array.from({ length: 4 }, () => ({ ...g.input(), type: "session.idle" })), "Done")
  assert.equal(g.prompts.length, 1)
  const h = await fixture(t)
  let id = 0
  h.ctx.session.context = async () => [{ info: { role: "assistant", id: `answer-${++id}` }, parts: [{ type: "text", text: "Done" }] }]
  await h.events(Array.from({ length: MAX_CORRECTIONS + 3 }, () => ({ ...h.input(), type: "session.idle" })))
  assert.equal(h.prompts.length, MAX_CORRECTIONS)
  assert.equal(h.counts.read, MAX_CORRECTIONS)
})

test("D01 idle event deadline preserves the subscription and stop cancels its bounded wait", async t => {
  const f = await fixture(t)
  await new Promise(resolve => setTimeout(resolve, WAIT_TIMEOUT_MS + 50))
  assert.match(f.warnings.join(), /timeout/)
  await f.events([{ ...f.input(), type: "session.idle" }], "Done")
  assert.equal(f.prompts.length, 1)
})

test("D04 disabling a stalled reader promptly allows the tool without invoking a writer", async t => {
  const old = process.env.TODO_GATE_OFF
  t.after(() => { if (old === undefined) delete process.env.TODO_GATE_OFF; else process.env.TODO_GATE_OFF = old })
  const f = await fixture(t)
  let started
  const entered = new Promise(resolve => { started = resolve })
  let aborted
  f.ctx.todoGate.read = (binding, { signal }) => { aborted = signal; started(); return new Promise(() => {}) }
  const call = f.before()
  await entered
  process.env.TODO_GATE_OFF = "1"
  await call
  assert.equal(aborted.aborted, true)
  assert.equal(f.counts.write, 0)
  assert.match(f.warnings.join(), /gate_off/)
})

test("D01 a writer resolving after timeout cannot confirm or clear the unresolved journal write", async t => {
  const f = await fixture(t)
  await f.before()
  let release, signal
  const original = f.ctx.todoGate.write
  f.ctx.todoGate.write = async (binding, request, options) => {
    signal = options.signal
    await new Promise(resolve => { release = resolve })
    return original(binding, request)
  }
  assert.equal(await f.after(), undefined)
  assert.equal(signal.aborted, true)
  release()
  await new Promise(resolve => setImmediate(resolve))
  // Model a host that ignored cancellation and committed late: no local receipt.
  assert.equal(f.record.revision, 2)
  assert.equal(await f.after(), undefined)
  assert.match((await f.context())[0].text, /write_unconfirmed/)
})

test("D12 a conflicting native call cannot clear its conflict through an unrelated successful write", async t => {
  const f = await fixture(t)
  await f.before()
  await f.before(f.input(), [active])
  await f.before(f.input("repair")); await f.after(f.input("repair"))
  assert.equal(f.counts.write, 1)
  assert.equal(await f.after(), undefined)
  assert.match((await f.context())[0].text, /call_conflict/)
})
