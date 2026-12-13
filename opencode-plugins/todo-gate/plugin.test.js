import test from "node:test"
import assert from "node:assert/strict"
import plugin, { LAW, NEED_LIST, TECHNICAL_CORRECTION, setup } from "./index.js"

const scope = { provider: "opencode", session: "a/b", task: "task" }
const active = { id: "T1", content: "Run check", status: "in_progress" }
const completed = { ...active, status: "completed", evidence: "E1" }
const key = (scope) => JSON.stringify([scope.provider, scope.session, scope.task])

function fixture(records = new Map(), events = []) {
  const hooks = new Map()
  const prompts = []
  const storage = new Map()
  let text = ""
  let finishEvents
  const eventsDone = new Promise((resolve) => { finishEvents = resolve })
  const ctx = {
    todoGate: { scopeOf: (event) => event.binding, read: (binding) => records.get(key(binding)) },
    session: {
      async hook(name, callback) { hooks.set(name, callback) },
      async context() { return [{ info: { role: "assistant" }, parts: [{ type: "text", text }] }] },
      async prompt(prompt) { prompts.push(prompt) },
    },
    tool: { async hook(name, callback) { hooks.set(name, callback) } },
    storage,
    event: {
      async *subscribe() {
        for (const event of events) yield event
        finishEvents()
      },
    },
  }
  return {
    ctx, hooks, prompts, storage, eventsDone,
    answer(value) { text = value },
    context(binding) {
      const event = { binding, system: [] }
      hooks.get("context")(event)
      return event.system[0].text
    },
    before(binding, tool, args, callID = "call") {
      return hooks.get("execute.before")({ binding, tool, callID }, { args })
    },
    after(binding, tool, output, callID = "call") {
      return hooks.get("execute.after")({ binding, tool, callID }, output)
    },
    commit(binding, revision, items) {
      records.set(key(binding), {
        ...binding, revision, claim_revision: revision, retained_ids: items.map((item) => item.id), items,
        targets: { T1: "check" },
        checks: { E1: { item: "T1", target: "check", check: "suite", result: "exit 0", outcome: "pass" } },
      })
    },
  }
}

test("the before hook propagates both aliases' closure denials and an unverified write never unlocks edits", async (t) => {
  const f = fixture()
  f.commit(scope, 0, [])
  t.after(await setup(f.ctx))
  assert.equal(plugin.id, "todo-gate")
  assert.ok(f.context(scope).startsWith(LAW))
  f.before(scope, "todowrite", { todos: [active] })
  assert.throws(() => f.before(scope, "edit", {}), { message: NEED_LIST })
  assert.match(f.context(scope), /write_unconfirmed/)
  f.commit(scope, 1, [active])
  f.after(scope, "todowrite", { todos: [active] })
  assert.doesNotThrow(() => f.before(scope, "edit", {}))
  for (const tool of ["todowrite", "todo-write"]) {
    assert.throws(() => f.before(scope, tool, { todos: [{ ...completed, evidence: undefined }] }), /missing_evidence/)
    assert.match(f.context(scope), /missing_evidence/)
  }
})

test("failed, stripped and mismatched tool executions cannot clear blockers", async (t) => {
  const f = fixture()
  f.commit(scope, 1, [active])
  t.after(await setup(f.ctx))
  f.before(scope, "todo-write", { todos: [completed] })
  assert.throws(() => f.after(scope, "todo-write", {}, "different"), /write_unconfirmed/)
  assert.throws(() => f.after(scope, "todo-write", { status: "failed" }), /write_failed/)
  assert.match(f.context(scope), /write_failed/)
  f.before(scope, "todo-write", { todos: [completed] })
  assert.throws(() => f.after(scope, "todo-write", {}), /write_unconfirmed/)
  assert.match(f.context(scope), /write_unconfirmed/)
  f.before(scope, "todo-write", { todos: [completed] })
  f.commit(scope, 2, [completed])
  assert.throws(() => f.after(scope, "todo-write", { todos: [{ ...completed, evidence: undefined }] }), /write_unconfirmed/)
  assert.match(f.context(scope), /write_unconfirmed/)
})

test("OpenCode 2.5.1 correlates native todo writes by id and keeps errors blocked", async (t) => {
  const f = fixture()
  f.commit(scope, 0, [])
  t.after(await setup(f.ctx))
  const before = f.hooks.get("execute.before")
  const after = f.hooks.get("execute.after")
  const event = {
    binding: scope,
    tool: "todowrite",
    sessionID: scope.session,
    agent: "build",
    messageID: "message",
    id: "native-initial",
    input: { todos: [active] },
  }

  before(event)
  f.commit(scope, 1, [active])
  assert.throws(() => after({ ...event, id: "foreign-call", status: "completed", result: {} }), /write_unconfirmed/)
  assert.match(f.context(scope), /write_unconfirmed/)
  after({ ...event, status: "completed", result: {} })
  assert.doesNotThrow(() => before({ ...event, tool: "shell", input: { command: "pwd" } }))

  const next = { ...event, id: "native-complete", input: { todos: [completed] } }
  before(next)
  assert.throws(() => after({ ...next, status: "error", error: { message: "tool failed" } }), /write_failed/)
  assert.match(f.context(scope), /write_failed/)
})

test("restart restores the matching committed revision and isolates sessions, providers and tasks", async (t) => {
  const records = new Map()
  const first = fixture(records)
  first.commit(scope, 0, [])
  const stop = await setup(first.ctx)
  first.before(scope, "todowrite", { todos: [active] })
  first.commit(scope, 1, [active])
  first.after(scope, "todowrite", {})
  first.before(scope, "todowrite", { todos: [completed] })
  stop()

  const restarted = fixture(records)
  t.after(await setup(restarted.ctx))
  assert.match(restarted.context(scope), /Run check \[open\]/)
  assert.doesNotThrow(() => restarted.before(scope, "edit", {}))
  for (const other of [
    { ...scope, session: "a_b" }, { ...scope, provider: "other" }, { ...scope, task: "new" },
  ]) {
    restarted.commit(other, 0, [])
    assert.throws(() => restarted.before(other, "edit", {}), { message: NEED_LIST })
    assert.match(restarted.context(other), /empty_list/)
  }
  assert.throws(() => restarted.before(undefined, "edit", {}), /source_unavailable/)
})

test("diagnostics are scoped and continue to block after a clarification or later revision", async (t) => {
  const next = { ...scope, task: "next" }
  const f = fixture(new Map(), [
    { type: "session.message", binding: scope },
    { type: "session.execution.succeeded", binding: next },
    { type: "session.execution.succeeded", binding: scope },
  ])
  f.answer("Проверка:")
  f.commit(scope, 3, [completed, { ...active, id: "T2", content: "New work" }])
  f.commit(next, 2, [completed])
  t.after(await setup(f.ctx))
  await f.eventsDone
  assert.deepEqual(f.prompts, [{
    sessionID: scope.session, text: "Completion withheld. Resolve New work [open] or report progress without claiming completion.",
  }])
  assert.equal(f.storage.get("todo-gate/" + key(scope)), 1)
  assert.equal(f.storage.has("todo-gate/" + key(next)), false)
})

test("technical lines trigger the existing correction even with verified closure", async (t) => {
  const f = fixture(new Map(), [{ type: "session.idle", binding: scope }])
  f.answer("RUNNER role=builder rc=0")
  f.commit(scope, 2, [completed])
  t.after(await setup(f.ctx))
  await f.eventsDone
  assert.deepEqual(f.prompts, [{ sessionID: scope.session, text: TECHNICAL_CORRECTION }])
})
