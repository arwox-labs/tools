import test from "node:test"
import assert from "node:assert/strict"
import { openItems, openTodos } from "./detect.js"
import { NEED_LIST, NO_ACTIVE_TODO, TAIL_CORRECTION, gateTool, setup, __resetMemory } from "./index.js"

const snapshot = (...todos) => ({
  type: "tool",
  name: "todowrite",
  state: { status: "completed", input: { todos } },
})

test("openItems retains roadmap item omitted from a later snapshot", () => {
  const result = openItems([snapshot({ content: "Карта A", status: "pending" }), snapshot({ content: "баг", status: "completed" })])
  assert.deepEqual(result.map((todo) => todo.content), ["Карта A"])
})

test("openItems closes an item on completed in a later snapshot", () => {
  assert.deepEqual(openItems([snapshot({ content: "Карта A", status: "in_progress" }), snapshot({ content: "карта a", status: "completed" })]), [])
})

test("openItems closes an item on cancelled in a later snapshot", () => {
  assert.deepEqual(openItems([snapshot({ content: "Карта A", status: "pending" }), snapshot({ content: "Карта A", status: "cancelled" })]), [])
})

test("AC1: last explicit state per item wins", () => {
  const messages = [
    snapshot({ content: "A", status: "pending" }),
    snapshot({ content: "A", status: "completed" }, { content: "B", status: "pending" }),
  ]
  assert.deepEqual(openTodos(messages).map((todo) => todo.content), ["B"])
})

test("openItems uses the last occurrence for normalized duplicate text", () => {
  const result = openItems([snapshot({ content: " Карта   A ", status: "pending" }, { content: "карта a", status: "completed" })])
  assert.deepEqual(result, [])
})

test("gate: shell denied without a list", () => {
  assert.throws(
    () => gateTool("index-shell-blocked", "shell", { command: "ls" }),
    (error) => error.message.startsWith("GATE[session]:") && error.message.includes("todo-листа"),
  )
})

test("gate: shell allowed with in_progress item", () => {
  gateTool("index-shell-allowed", "todowrite", {
    todos: [{ content: "run command", status: "in_progress" }],
  })
  assert.doesNotThrow(() => gateTool("index-shell-allowed", "shell", { command: "ls" }))
})

test("gate: completed-only list denies shell and edit, while todowrite stays allowed", () => {
  gateTool("index-completed-only", "todowrite", {
    todos: [{ content: "finished", status: "completed" }],
  })
  assert.throws(() => gateTool("index-completed-only", "shell", {}), (error) => error.message === NO_ACTIVE_TODO)
  assert.throws(() => gateTool("index-completed-only", "edit", {}), (error) => error.message === NO_ACTIVE_TODO)
  assert.doesNotThrow(() => gateTool("index-completed-only", "todowrite", {
    todos: [{ content: "current", status: "in_progress" }],
  }))
})

test("gate: list with in_progress allows shell and todowrite", () => {
  gateTool("index-active", "todowrite", {
    todos: [{ content: "current", status: "in_progress" }],
  })
  assert.doesNotThrow(() => gateTool("index-active", "shell", {}))
  assert.doesNotThrow(() => gateTool("index-active", "todowrite", {
    todos: [{ content: "current", status: "in_progress" }],
  }))
})

test("todowrite remains available before a list exists", () => {
  assert.doesNotThrow(() => gateTool("index-todowrite", "todowrite", {
    todos: [{ content: "start task", status: "pending" }],
  }))
})

test("task is denied without a todo list", () => {
  assert.throws(() => gateTool("index-task-blocked", "task", {}), (error) => error.message === NEED_LIST)
})

test("idle hook corrects a deferral while todos remain open", async () => {
  __resetMemory()
  const prompts = []
  const messages = [
    { info: { role: "assistant" }, parts: [snapshot({ content: "finish dedupe", status: "pending" })] },
    { info: { role: "assistant" }, parts: [{ type: "text", text: "Следующий атом — каталог скилов" }] },
  ]
  const ctx = {
    session: {
      hook: async () => {},
      context: async () => messages,
      prompt: async (prompt) => prompts.push(prompt),
    },
    event: { subscribe: async function* () { yield { type: "session.idle", sessionID: "tail-deferral-test" } } },
    storage: { get: () => 0, set: () => {} },
  }
  const stop = await setup(ctx)
  await new Promise((resolve) => setImmediate(resolve))
  stop()
  assert.equal(prompts.length, 1)
  assert.equal(prompts[0].text, TAIL_CORRECTION)
})

test("idle hook does not correct a deferral when no todos remain open", async () => {
  __resetMemory()
  const prompts = []
  const messages = [{ info: { role: "assistant" }, parts: [snapshot({ content: "finish dedupe", status: "completed" }), { type: "text", text: "later" }] }]
  const ctx = {
    session: { hook: async () => {}, context: async () => messages, prompt: async (prompt) => prompts.push(prompt) },
    event: { subscribe: async function* () { yield { type: "session.idle", sessionID: "tail-no-open-test" } } },
    storage: { get: () => 0, set: () => {} },
  }
  const stop = await setup(ctx)
  await new Promise((resolve) => setImmediate(resolve))
  stop()
  assert.equal(prompts.length, 0)
})
