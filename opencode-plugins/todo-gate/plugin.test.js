import test from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync, unlinkSync } from "node:fs"
import plugin, { __resetMemory, CORRECTION, EMPTY_LIST, EVENT_TYPES, LAW, MAX_CORRECTIONS, NEED_LIST, NO_ACTIVE_TODO, TECHNICAL_CORRECTION, gateTool, hasTechnicalLines, setup } from "./index.js"
import { claimsDone } from "./detect.js"

function todoPart(todos) {
  return { type: "tool", name: "todowrite", state: { status: "completed", input: { todos } } }
}

function messages(todos, text) {
  return [{ info: { role: "assistant" }, parts: [todoPart(todos), { type: "text", text }] }]
}

function createContext({ events, messages: list }) {
  let contextHook
  const prompts = []
  const storage = new Map()
  let finishEvents
  const eventsDone = new Promise((resolve) => { finishEvents = resolve })
  const ctx = {
    session: {
      async hook(name, callback) {
        assert.equal(name, "context")
        contextHook = callback
      },
      async context() { return list },
      async prompt(prompt) { prompts.push(prompt) },
    },
    storage: {
      get(key) { return storage.get(key) },
      set(key, value) { storage.set(key, value) },
    },
    event: {
      async *subscribe({ types }) {
        for (const event of events) yield event
        finishEvents()
      },
    },
  }
  return { ctx, prompts, storage, eventsDone, getContextHook: () => contextHook }
}

test("exports the V2 plugin and injects LAW in the context hook", async () => {
  assert.equal(plugin.id, "todo-gate")
  const fixture = createContext({ events: [], messages: [] })
  const cleanup = await setup(fixture.ctx)
  const event = { system: [] }
  await fixture.getContextHook()(event)
  assert.deepEqual(event.system, [{ type: "text", text: LAW }])
  cleanup()
})

test("subscribes to current execution completion events", () => {
  assert.ok(EVENT_TYPES.includes("session.execution.succeeded"))
})

test("claimsDone recognizes completion claims and rejects checkpoints", () => {
  assert.equal(claimsDone("Готово: 3 дефекта исправлены"), true)
  assert.equal(claimsDone("Контрольная точка: обновите приложение"), false)
})

test("hasTechnicalLines recognizes RUNNER metadata", () => {
  assert.equal(hasTechnicalLines("RUNNER role=builder rc=0"), true)
})

test("hasTechnicalLines ignores ordinary replies", () => {
  assert.equal(hasTechnicalLines("Обычный ответ"), false)
})

test("hasTechnicalLines ignores file paths", () => {
  assert.equal(hasTechnicalLines("Проверка: /root/x.md"), false)
})

test("technical lines trigger the shared correction flow", async () => {
  const fixture = createContext({
    events: [{ sessionID: "technical-session" }],
    messages: messages([{ content: "finish work", status: "pending" }], "RUNNER role=builder rc=0"),
  })
  const cleanup = await setup(fixture.ctx)
  await fixture.eventsDone
  cleanup()
  assert.deepEqual(fixture.prompts, [{ sessionID: "technical-session", text: TECHNICAL_CORRECTION }])
})

test("AC3: gate fires when open todos meet a completion claim", async () => {
  const fixture = createContext({
    events: [{ sessionID: "abcd-session" }],
    messages: messages([
      { content: "write index.js", status: "in_progress" },
      { content: "run tests", status: "pending" },
      { content: "done thing", status: "completed" },
    ], "Готово"),
  })
  const cleanup = await setup(fixture.ctx)
  await fixture.eventsDone
  cleanup()
  assert.equal(fixture.prompts.length, 1)
  assert.equal(fixture.prompts[0].sessionID, "abcd-session")
  assert.ok(fixture.prompts[0].text.includes("write index.js"), fixture.prompts[0].text)
  assert.ok(fixture.prompts[0].text.includes("run tests"), fixture.prompts[0].text)
  assert.ok(!fixture.prompts[0].text.includes("done thing"), fixture.prompts[0].text)
})

test("AC4: gate stays silent when every todo is completed", async () => {
  const fixture = createContext({
    events: [{ sessionID: "abcd-session" }],
    messages: messages([{ content: "write index.js", status: "completed" }], "Готово"),
  })
  const cleanup = await setup(fixture.ctx)
  await fixture.eventsDone
  cleanup()
  assert.deepEqual(fixture.prompts, [])
})

test("gate stays silent when open todos exist but the reply claims nothing", async () => {
  const fixture = createContext({
    events: [{ sessionID: "abcd-session" }],
    messages: messages([{ content: "write index.js", status: "pending" }], "Контрольная точка: владелец вводит пароль"),
  })
  const cleanup = await setup(fixture.ctx)
  await fixture.eventsDone
  cleanup()
  assert.deepEqual(fixture.prompts, [])
})

test("caps corrections at five within one user turn", async () => {
  const fixture = createContext({
    events: Array.from({ length: 7 }, () => ({ sessionID: "abcd-session" })),
    messages: messages([{ content: "open", status: "pending" }], "Готово"),
  })
  const cleanup = await setup(fixture.ctx)
  await fixture.eventsDone
  cleanup()
  assert.equal(MAX_CORRECTIONS, 5)
  assert.equal(fixture.prompts.length, 5)
  assert.equal(fixture.storage.get("todo-gate/abcd-session"), 5)
})

test("a new user message resets the per-turn counter", async () => {
  const fixture = createContext({
    events: [
      ...Array.from({ length: 7 }, () => ({ sessionID: "abcd-session" })),
      { type: "session.message", sessionID: "abcd-session", properties: { info: { role: "user" } } },
      { sessionID: "abcd-session" },
    ],
    messages: messages([{ content: "open", status: "pending" }], "Готово"),
  })
  const cleanup = await setup(fixture.ctx)
  await fixture.eventsDone
  cleanup()
  assert.equal(fixture.prompts.length, 6)
  assert.equal(fixture.storage.get("todo-gate/abcd-session"), 1)
})

test("the correction names the open items through the CORRECTION template", async () => {
  const fixture = createContext({
    events: [{ sessionID: "abcd-session" }],
    messages: messages([{ content: "install plugin", status: "pending" }], "PASS"),
  })
  const cleanup = await setup(fixture.ctx)
  await fixture.eventsDone
  cleanup()
  assert.equal(fixture.prompts[0].text, CORRECTION.replace("<list>", "install plugin"))
})

test("gate: empty todo list is rejected", () => {
  assert.throws(() => gateTool("g-empty", "todowrite", { todos: [] }), (e) => e.message === EMPTY_LIST)
  assert.throws(() => gateTool("g-empty", "todowrite", {}), (e) => e.message === EMPTY_LIST)
})

test("gate: file edit before any list is blocked", () => {
  assert.throws(() => gateTool("g-block", "edit", { filePath: "x" }), (e) => e.message === NEED_LIST)
  assert.throws(() => gateTool("g-block", "write", {}), (e) => e.message === NEED_LIST)
})

test("gate: shell denied without a list", () => {
  assert.throws(
    () => gateTool("g-shell-blocked", "shell", { command: "ls" }),
    (error) => error.message.startsWith("GATE[session]:"),
  )
})

test("gate: shell allowed with in_progress item", () => {
  gateTool("g-shell-allowed", "todowrite", {
    todos: [{ content: "run a check", status: "in_progress" }],
  })
  assert.doesNotThrow(() => gateTool("g-shell-allowed", "shell", { command: "ls" }))
})

test("gate: git delivery command is allowed without an active item", () => {
  gateTool("g-git-no-active", "todowrite", { todos: [{ content: "finish work", status: "pending" }] })
  assert.doesNotThrow(() => gateTool("g-git-no-active", "shell", { command: "git status" }))
})

test("gate: git command after cd is allowed without an active item", () => {
  gateTool("g-git-cd-no-active", "todowrite", { todos: [{ content: "finish work", status: "pending" }] })
  assert.doesNotThrow(() => gateTool("g-git-cd-no-active", "shell", { command: "cd /x; git status" }))
})

test("gate: tail-guard is allowed without an active item", () => {
  gateTool("g-tail-guard-no-active", "todowrite", { todos: [{ content: "finish work", status: "pending" }] })
  assert.doesNotThrow(() => gateTool("g-tail-guard-no-active", "shell", { command: "/root/workspaces/tools/bin/tail-guard -" }))
})

test("gate: non-delivery shell command still requires an active item", () => {
  gateTool("g-rm-no-active", "todowrite", { todos: [{ content: "finish work", status: "pending" }] })
  assert.throws(() => gateTool("g-rm-no-active", "shell", { command: "rm x" }), (error) => error.message === NO_ACTIVE_TODO)
})

test("gate: git delivery command still requires a non-empty list", () => {
  assert.throws(() => gateTool("g-git-empty", "shell", { command: "git push" }), (error) => error.message === NEED_LIST)
})

test("gate: closing command still requires a non-empty list", () => {
  assert.throws(() => gateTool("g-closing-empty", "shell", { command: "bin/tail-guard -" }), (error) => error.message === NEED_LIST)
})

test("gate: a non-empty list unlocks file edits for that session", () => {
  assert.doesNotThrow(() => gateTool("g-ok", "todowrite", { todos: [{ content: "do x", status: "in_progress" }] }))
  assert.doesNotThrow(() => gateTool("g-ok", "edit", { filePath: "x" }))
})

test("gate: sessions are isolated — one list does not unlock another session", () => {
  gateTool("g-a", "todowrite", { todos: [{ content: "a", status: "pending" }] })
  assert.throws(() => gateTool("g-b", "edit", {}), (e) => e.message === NEED_LIST)
})

test("gate: MCP tools require a list", () => {
  assert.throws(() => gateTool("g-mcp-empty", "context7_query-docs", {}), (e) => e.message === NEED_LIST)
})

test("gate: MCP tools require an in_progress item", () => {
  gateTool("g-mcp-pending", "todowrite", { todos: [{ content: "research docs", status: "pending" }] })
  assert.throws(() => gateTool("g-mcp-pending", "context7_query-docs", {}), (e) => e.message === NO_ACTIVE_TODO)
})

test("gate: read is allowed with an empty list", () => {
  assert.doesNotThrow(() => gateTool("g-read-empty", "read", { filePath: "x" }))
})

test("todowrite persists its list in the session file", () => {
  const sessionID = `persist-${process.pid}-file!`
  const safeID = sessionID.replace(/[^A-Za-z0-9_-]/g, "_")
  const file = `/tmp/opencode/todo/${safeID}.json`
  try {
    gateTool(sessionID, "todowrite", { todos: [{ content: "persist this item", status: "pending" }] })
    assert.equal(existsSync(file), true)
    assert.deepEqual(JSON.parse(readFileSync(file, "utf8")), [{ content: "persist this item", status: "pending" }])
  } finally {
    if (existsSync(file)) unlinkSync(file)
  }
})

test("restores a persisted list after memory is reset", () => {
  const sessionID = `persist-${process.pid}-restore`
  const file = `/tmp/opencode/todo/${sessionID}.json`
  try {
    gateTool(sessionID, "todowrite", { todos: [{ content: "resume this item", status: "in_progress" }] })
    __resetMemory()
    assert.doesNotThrow(() => gateTool(sessionID, "edit", { filePath: "x" }))
  } finally {
    if (existsSync(file)) unlinkSync(file)
    __resetMemory()
  }
})

test("does not restore a list after memory reset when its file is gone", () => {
  const sessionID = `persist-${process.pid}-missing`
  const file = `/tmp/opencode/todo/${sessionID}.json`
  try {
    gateTool(sessionID, "todowrite", { todos: [{ content: "remove this item", status: "in_progress" }] })
    __resetMemory()
    if (existsSync(file)) unlinkSync(file)
    assert.throws(() => gateTool(sessionID, "edit", { filePath: "x" }), (error) => error.message === NEED_LIST)
  } finally {
    if (existsSync(file)) unlinkSync(file)
    __resetMemory()
  }
})
