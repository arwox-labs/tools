import test from "node:test"
import assert from "node:assert/strict"
import { openItems, openTodos } from "./detect.js"
import { CORRECTION, NEED_LIST, NO_ACTIVE_TODO, gateTool, setup } from "./index.js"

const snapshot = (...todos) => ({
  type: "tool",
  name: "todowrite",
  state: { status: "completed", input: { todos } },
})

async function collectCorrections(todos, text, count) {
  const prompts = []
  const storage = new Map()
  let finishEvents
  const eventsDone = new Promise((resolve) => { finishEvents = resolve })
  const sessionID = "index-corrections"
  const cleanup = await setup({
    session: {
      async hook() {},
      async context() {
        return [{ info: { role: "assistant" }, parts: [snapshot(...todos), { type: "text", text }] }]
      },
      async prompt(prompt) { prompts.push(prompt) },
    },
    storage,
    event: {
      async *subscribe() {
        for (let index = 0; index < count; index++) {
          yield { type: "session.execution.succeeded", sessionID }
        }
        finishEvents()
      },
    },
  })
  try {
    await eventsDone
    return prompts
  } finally {
    cleanup()
  }
}

test("sends a correction on every message while items stay open", async () => {
  const prompts = await collectCorrections([{ content: "open", status: "pending" }], "Готово", 7)
  assert.equal(prompts.length, 7)
  assert.equal(prompts[5].text, CORRECTION.replace("<list>", "open"))
  assert.equal(prompts[6].text, CORRECTION.replace("<list>", "open"))
})

test("no correction when the list is closed", async () => {
  const prompts = await collectCorrections([{ content: "open", status: "completed" }], "Проверка: /root/x.md", 1)
  assert.deepEqual(prompts, [])
})

test("correction survives repeated identical claims", async () => {
  const prompts = await collectCorrections([{ content: "open", status: "pending" }], "Готово", 3)
  assert.deepEqual(prompts.map((prompt) => prompt.text), Array(3).fill(CORRECTION.replace("<list>", "open")))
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

test("clarification keeps an active list armed off and allows a tool call", async () => {
  const sessionID = "index-clarification-active"
  gateTool(sessionID, "todowrite", {
    todos: [{ content: "current", status: "in_progress" }],
  })
  let finishEvents
  const eventsDone = new Promise((resolve) => { finishEvents = resolve })
  const cleanup = await setup({
    session: { async hook() {}, async context() { return [] } },
    storage: { set() { throw new Error("counter should not reset") }, get() { return 0 } },
    event: {
      async *subscribe() {
        yield { type: "session.message", sessionID, properties: { info: { role: "user" } } }
        finishEvents()
      },
    },
  })
  try {
    await eventsDone
    assert.doesNotThrow(() => gateTool(sessionID, "shell", { command: "ls" }))
  } finally {
    cleanup()
  }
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

test("gate: completed list allows a sed and cut pipeline", () => {
  const sessionID = "index-completed-read-pipeline"
  gateTool(sessionID, "todowrite", {
    todos: [{ content: "finished", status: "completed" }],
  })
  assert.doesNotThrow(() => gateTool(sessionID, "shell", {
    command: "cd /tmp && sed -n '1,5p' f | cut -c1-10",
  }))
})

test("gate: completed list blocks sed in-place editing", () => {
  const sessionID = "index-completed-sed-in-place"
  gateTool(sessionID, "todowrite", {
    todos: [{ content: "finished", status: "completed" }],
  })
  assert.throws(() => gateTool(sessionID, "shell", {
    command: "sed -i 's/a/b/' f",
  }), { message: NO_ACTIVE_TODO })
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
