import test from "node:test"
import assert from "node:assert/strict"
import { NEED_LIST, gateTool } from "./index.js"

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

test("todowrite remains available before a list exists", () => {
  assert.doesNotThrow(() => gateTool("index-todowrite", "todowrite", {
    todos: [{ content: "start task", status: "pending" }],
  }))
})

test("task is denied without a todo list", () => {
  assert.throws(() => gateTool("index-task-blocked", "task", {}), (error) => error.message === NEED_LIST)
})
