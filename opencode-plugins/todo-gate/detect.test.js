import test from "node:test"
import assert from "node:assert/strict"
import { abandonedWork, claimsDone, defersWork, openTodos } from "./detect.js"

function todoPart(todos) {
  return { type: "tool", name: "todowrite", state: { status: "completed", input: { todos }, output: { todos }, metadata: { todos } } }
}

function assistant(parts) {
  return { info: { role: "assistant" }, parts }
}

test("AC1: openTodos returns pending and in_progress items from the last todowrite part", () => {
  const messages = [
    assistant([todoPart([
      { content: "write detect.js", status: "completed" },
      { content: "write index.js", status: "in_progress" },
      { content: "install plugin", status: "pending" },
      { content: "dropped idea", status: "cancelled" },
    ])]),
  ]
  assert.deepEqual(openTodos(messages).map((todo) => todo.content), ["write index.js", "install plugin"])
})

test("AC1: openTodos returns [] when every todo is completed or cancelled", () => {
  const messages = [
    assistant([todoPart([
      { content: "one", status: "completed" },
      { content: "two", status: "cancelled" },
    ])]),
  ]
  assert.deepEqual(openTodos(messages), [])
})

test("AC1: openTodos returns [] without any todowrite part", () => {
  assert.deepEqual(openTodos([assistant([{ type: "text", text: "Готово" }])]), [])
  assert.deepEqual(openTodos([]), [])
})

test("AC1: an item stays open until explicitly completed or cancelled", () => {
  const messages = [
    assistant([todoPart([{ content: "stale", status: "in_progress" }])]),
    assistant([todoPart([{ content: "fresh", status: "completed" }])]),
  ]
  assert.deepEqual(openTodos(messages), [{ content: "stale", status: "in_progress" }])
})

test("AC1: an explicitly completed item is closed", () => {
  const messages = [
    assistant([todoPart([{ content: "stale", status: "in_progress" }])]),
    assistant([todoPart([{ content: "stale", status: "completed" }])]),
  ]
  assert.deepEqual(openTodos(messages), [])
})

test("AC2: claimsDone is true for completion claims", () => {
  for (const text of ["Готово", "PASS", "all done", "Done.", "**Done**", "- PASS", "Выполнено", "Итог: все задачи закрыты"]) {
    assert.equal(claimsDone(text), true, text)
  }
})

test("AC2: claimsDone is false for negations", () => {
  for (const text of ["не готово", "NOT done", "not done yet", "не выполнено"]) {
    assert.equal(claimsDone(text), false, text)
  }
})

test("AC2: claimsDone is false for a control-point line", () => {
  assert.equal(claimsDone("Контрольная точка: done elsewhere"), false)
})

test("defersWork catches the reported Russian and English tail phrasings", () => {
  for (const text of ["Следующий атом — каталог скилов", "Проверка Sol 6.1 — следующим ходом", "Оставлю на следующий ход", "next step: dedupe"]) {
    assert.equal(defersWork(text), true, text)
  }
})

test("defersWork ignores control points and fenced code", () => {
  assert.equal(defersWork("Контрольная точка: дать доступ"), false)
  assert.equal(defersWork("```txt\nlater\n```"), false)
})

test("abandonedWork combines deferral and completion detection", () => {
  assert.equal(abandonedWork("later"), true)
  assert.equal(abandonedWork("Готово"), true)
  assert.equal(abandonedWork("Продолжаю работу"), false)
})
