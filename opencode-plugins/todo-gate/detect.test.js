import test from "node:test"
import assert from "node:assert/strict"
import { claimsDone, inspectTodos, openItems, openTodos } from "./detect.js"

const active = { id: "T1", content: "Same text", status: "in_progress" }
const completed = { ...active, status: "completed", evidence: "E1" }
const other = { ...active, id: "T2" }
const record = {
  targets: { T1: "check", T2: "check" },
  checks: {
    E1: { item: "T1", target: "check", check: "suite", result: "exit 0", outcome: "pass" },
    F1: { item: "T1", target: "check", check: "suite", result: "exit 1", outcome: "fail" },
  },
}
function snapshot(...todos) {
  return { type: "tool", name: "todowrite", state: { status: "completed", input: { todos } } }
}

test("missing history is unavailable and empty snapshots block", () => {
  assert.equal(openTodos, openItems)
  assert.equal(openItems([])[0].code, "source_unavailable")
  assert.equal(openItems([snapshot()])[0].code, "empty_list")
})

test("history follows stable IDs across content changes, retains omissions and distinguishes identical content", () => {
  const result = openItems([snapshot(active, other), snapshot({ ...completed, content: "Renamed" })], record)
  assert.deepEqual(result.map(({ id, code }) => [id, code]), [["T2", "dropped_item"]])
  assert.deepEqual(openItems([snapshot(active, other), snapshot(completed, other)], record)
    .map(({ id, code }) => [id, code]), [["T2", "open"]])
})

test("an incoming item without an ID reuses the prior ID for the same content", () => {
  const { id, ...incoming } = completed
  const options = { previous: [active], retained: [id], record }
  assert.deepEqual(inspectTodos([incoming], options), [])
  assert.deepEqual(inspectTodos([{ ...incoming, content: "Renamed" }], options)
    .map(({ id, code }) => [id, code]), [[undefined, "invalid_item"], ["T1", "dropped_item"]])
})

test("ID adoption reserves explicit IDs and uses each prior ID at most once", () => {
  const incoming = { content: active.content, status: active.status }
  const options = { previous: [active, other] }
  assert.deepEqual(inspectTodos([incoming, active], options), [])
  assert.deepEqual(inspectTodos([incoming, incoming], options), [])
  assert.deepEqual(inspectTodos([incoming, incoming, incoming], options)
    .map(({ code }) => code), ["invalid_item"])
})

test("only verified closures clear blockers", () => {
  for (const evidence of [undefined, null, " "]) {
    assert.equal(openItems([snapshot({ ...completed, evidence })], record)[0].code, "missing_evidence")
  }
  assert.equal(openItems([snapshot(completed)])[0].code, "invalid_evidence")
  assert.equal(openItems([snapshot({ ...other, status: "completed", evidence: "E1" })], record)[0].code, "invalid_evidence")
  assert.equal(openItems([snapshot({ ...active, status: "failed", evidence: "F1" })], record)[0].code, "failed")
  assert.deepEqual(openItems([snapshot(active), snapshot(completed)], record), [])
})

test("cancellation blocks until its replacement finishes with equivalent evidence", () => {
  const cancelled = { ...other, status: "cancelled", reason: "Superseded", replacement_id: "T1" }
  assert.equal(openItems([snapshot(cancelled, active)], record)[0].code, "replacement_open")
  assert.equal(openItems([snapshot({ ...cancelled, reason: "" }, completed)], record)[0].code, "missing_reason")
  assert.equal(openItems([snapshot(cancelled)], record)[0].code, "invalid_replacement")
  assert.deepEqual(openItems([snapshot(cancelled, completed)], record), [])
})

test("failed tool snapshots cannot replace the last successful snapshot", () => {
  const failed = snapshot(completed)
  failed.state.status = "error"
  assert.equal(openItems([snapshot(active), failed], record)[0].code, "open")
})

test("completion forms match with list and bold prefixes", () => {
  for (const text of [
    "Готово", "PASS", "all done", "Done.", "**Done**", "- PASS", "Выполнено", "Итог: все",
    "Status: all", "задача закрыта", "хвостов нет", "**Финализация**", "1. **Сделано**",
    "Выпущено", "всё сделано", "задача выполнена", "completed", "PASSPORT: PASS", "Проверка:",
  ]) assert.equal(claimsDone(text), true, text)
})

test("negations and checkpoints do not hide claims outside their scope", () => {
  for (const text of ["не готово", "NOT done", "не задача закрыта", "- **Контрольная точка:** PASS", "Проверил 1 файл"]) {
    assert.equal(claimsDone(text), false, text)
  }
  for (const text of ["не готово; **PASS**", "not done, completed", "Контрольная точка: тест\nГотово"]) {
    assert.equal(claimsDone(text), true, text)
  }
})
