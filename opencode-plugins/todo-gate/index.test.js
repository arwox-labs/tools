import test from "node:test"
import assert from "node:assert/strict"
import { gateTool, NEED_LIST, NO_ACTIVE_TODO } from "./index.js"

const scope = { provider: "opencode", session: "session", task: "task" }
const active = { id: "T1", content: "Run check", status: "in_progress" }
const completed = { ...active, status: "completed", evidence: "E1" }
const failed = { ...active, status: "failed", evidence: "F1" }
const record = {
  ...scope, revision: 1, claim_revision: 1, retained_ids: ["T1"], items: [active],
  targets: { T1: "check", T2: "check", T3: "unrelated" },
  checks: {
    E1: { item: "T1", target: "check", check: "suite", result: "exit 0", outcome: "pass" },
    F1: { item: "T1", target: "check", check: "suite", result: "exit 1", outcome: "fail" },
  },
}

function write(todos, source = record, tool = "todowrite") {
  return gateTool(scope, tool, { todos }, () => source)
}

test("both write aliases reject missing or unverified closure evidence", () => {
  for (const tool of ["todowrite", "todo-write"]) {
    for (const evidence of [undefined, null, "   "]) {
      assert.throws(() => write([{ ...completed, evidence }], record, tool), /missing_evidence/)
    }
    for (const evidence of ["missing", "F1"]) {
      assert.throws(() => write([{ ...completed, evidence }], record, tool), /invalid_evidence/)
    }
    assert.throws(() => write([completed], { ...record, targets: { T1: "changed" } }, tool), /invalid_evidence/)
    assert.deepEqual(write([completed], record, tool), { revision: 1, todos: [completed] })
  }
})

test("empty, dropped, duplicate and malformed entries are denied", () => {
  assert.throws(() => write([]), /empty_list/)
  assert.throws(() => write([{ ...active, id: "T2" }]), /dropped_item \(T1\)/)
  assert.throws(() => write([active, active]), /duplicate_id/)
  assert.throws(() => write([{ ...active, id: " " }]), /invalid_item/)
  assert.throws(() => write([{ ...active, status: "pending" }]), /pending/)
  assert.throws(() => write([{ ...active, status: "done" }]), /invalid_status/)
})

test("cancellation requires a reason and a distinct, same-target replacement", () => {
  const cancelled = { ...active, status: "cancelled", reason: "Superseded", replacement_id: "T2" }
  const replacement = { ...active, id: "T2" }
  assert.throws(() => write([{ ...cancelled, reason: " " }, replacement]), /missing_reason/)
  for (const replacement_id of [undefined, "T1", "absent", "T3"]) {
    assert.throws(() => write([{ ...cancelled, replacement_id }, replacement, { ...active, id: "T3" }]), /invalid_replacement/)
  }
  const cycle = { ...cancelled, id: "T2", replacement_id: "T1" }
  assert.throws(() => write([cancelled, cycle], { ...record, items: [active, replacement] }), /invalid_replacement/)
  assert.doesNotThrow(() => write([cancelled, replacement]))
  assert.throws(() => write([active, replacement], { ...record, items: [cancelled, replacement] }), /invalid_transition/)
})

test("new and failed items must pass through in_progress before closure", () => {
  const initial = { ...record, revision: 0, claim_revision: 0, retained_ids: [], items: [] }
  assert.throws(() => write([completed], initial), /invalid_transition/)
  assert.doesNotThrow(() => write([active], initial))
  assert.doesNotThrow(() => write([failed]))
  const previous = { ...record, items: [failed] }
  assert.throws(() => write([completed], previous), /invalid_transition/)
  assert.throws(() => write([{ ...active, evidence: "F1" }], previous), /unexpected_evidence/)
  assert.doesNotThrow(() => write([active], previous))
})

test("missing, malformed, stale and foreign sources fail closed", () => {
  assert.throws(() => gateTool(scope, "edit", {}), /source_unavailable/)
  assert.throws(() => write([active], { ...record, checks: null }), /source_unavailable/)
  assert.throws(() => write([active], { ...record, claim_revision: 0 }), /stale_revision/)
  for (const field of ["provider", "session", "task"]) {
    assert.throws(() => write([active], { ...record, [field]: "other" }), /scope_mismatch/)
  }
})

test("edits require active work and existing read-only shell detection is preserved", () => {
  const initial = { ...record, revision: 0, claim_revision: 0, retained_ids: [], items: [] }
  assert.throws(() => gateTool(scope, "read", {}, () => initial), { message: NEED_LIST })
  assert.doesNotThrow(() => gateTool(scope, "edit", {}, () => record))
  const closed = { ...record, items: [completed] }
  const read = () => closed
  assert.doesNotThrow(() => gateTool(scope, "read", {}, read))
  assert.doesNotThrow(() => gateTool(scope, "shell", { command: "cd /tmp && sed -n '1,5p' f | cut -c1-10" }, read))
  assert.throws(() => gateTool(scope, "shell", { command: "sed -i 's/a/b/' f" }, read), { message: NO_ACTIVE_TODO })
  assert.throws(() => gateTool(scope, "edit", {}, read), { message: NO_ACTIVE_TODO })
})
