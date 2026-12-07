import test from "node:test"
import assert from "node:assert/strict"
import { NEED_LIST, NO_ACTIVE_TODO, gateTool } from "./index.js"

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
