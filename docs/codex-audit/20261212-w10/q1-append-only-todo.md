# Append-only todos with a 50-item working list

## Decision and contract

Keep 1 append-only journal per authenticated `(provider, session, task)`. Its retained history can exceed 50 rows. Its working list has exactly 50 available slots. Closing a row must release its slot while preserving its ID, original position, target, and check history. A lifetime limit of 50 retained IDs would make admission of item 51 impossible even after all 50 were finished.

The host binds a new owner message to the current scope and persists its request ID and priority in the existing intake record. The todo list grows by exactly 1 item on admission. The host mints the item ID, stores the immutable request reference, content, acceptance target and priority, and assigns the next creation ordinal. New items start `in_progress`. A separate read view selects which outstanding item to work on. The owner message, a session restart, a full-array tool payload, and a retry confer no authority to start a new list or seal a new baseline.

A status event changes exactly 1 existing item. Its only writable fields are `status`, `evidence` and `reason`. Added or removed fields count as changes. Every other key and value, including original text, ID, target, request reference, creation ordinal and priority, is immutable. A typo stays in the original text. A linked correction note may quote the corrected wording in the audit history outside the todo rows. The display shows both versions and verification still uses the original target. A change in the requested outcome requires a separately admitted item.

## Current gate and claims

Paths below are relative to the installed root `/root/workspaces/tools` and the candidate root `/tmp/opencode/candidate`.

| Component | Observed behavior and consequence |
|---|---|
| `opencode-plugins/todo-gate/detect.js:41–95` | Both copies are byte-identical. They check previous and retained IDs, duplicates, status, evidence and replacement chains. The map-based comparison ignores array order. An existing item can change content when the proposed status is `in_progress`. Several otherwise valid changes can share 1 snapshot. |
| `opencode-plugins/todo-gate/index.js` | Installed lines 62–81 run checks before dispatch and can throw for other tools. Lines 129–150 verify the returned array and revision after a write. Candidate lines 357–410 capture proposals and report issues. Lines 448–468 call the host writer and verify the durable result. The atomic host write is the enforcement point for this design. |
| `bin/todo-gate` | Installed `validate_claim` checks the supplied snapshot, target/evidence and retained IDs. Candidate `validate_claim` treats even a well-formed caller-supplied fd 3 as insufficient to authorize publication. A claim-time snapshot alone cannot prove the sequence of edits. |
| `bin/tail-guard`, `bin/answer-guard` | Both versions route a detected completion claim through `tail-guard --complete` and `todo-gate --claim`. The candidate tail guard validates the child verdict and the candidate answer guard distinguishes quotations and partial counts. Candidate host release separately checks sealed criteria, committed state and receipts. These are consumers of committed history. |

## Slots and priority

Each `in_progress` or `failed` row costs 1 slot. Failure still needs work. A verified `completed` row costs 0. A valid `cancelled` row costs 0 only after its same-target replacement is verified complete. To make this local and deterministic, admit cancellation only when the replacement chain already ends in verified completion. Store the distinct replacement ID inside the immutable cancellation receipt referenced by `reason`. Derive the legacy claim reader's `replacement_id` from that receipt when projecting the claim. An unresolved legacy cancellation costs 1 until reconciled. A rejected or unverified close releases 0 slots.

At 50 occupied slots the next append and any slot-consuming reopen receive `cap_reached`. No eviction, failed-item discount, overflow row, or urgent exception is permitted. Preserve the owner request in intake as awaiting admission, outside the todo list. Return its request ID with the refusal. The finisher verifies an actual outstanding target and commits its close, reducing occupancy from 50 to 49. The intake dispatcher retries the highest-priority waiting request against the new head. A successful append restores occupancy to 50. If no item can honestly close, intake stays waiting and the caller sees the refusal. Pending intake must be visible to the owner and precludes a whole-task completion claim.

| Class | Admission and dispatch rank |
|---|---|
| P0 | Explicit owner instruction to handle immediately |
| P1 | Other new owner requests, by default |
| P2 | Planned execution work |
| P3 | Deferred work |

Append at the physical tail, including when rank is P0. Read open work by ascending class, then ascending creation ordinal. Dispatch queued intake by the same class and original host receipt sequence. Keep closed history in creation order. Priority affects selection at the next dispatch boundary. It never mutates committed rows. In particular a newly admitted P0 can run before older P2 work while closed items keep their positions.

## Ordered-prefix diff and compare-and-swap

Inside the host writer transaction, load the authenticated scope and its last committed head. Standalone arrays, tool output and author-supplied baselines have no standing. Use the same reducer for the proposed operation and for journal replay. A full snapshot supplied for compatibility must be compared against the full canonical sequence, including closed IDs. A paginated working view cannot serve as a replacement snapshot.

1. Deduplicate by scoped request/admission ID for append and scoped operation ID for other writes. An exact replay returns the original receipt without another revision, including after a timeout. Reuse with changed intent is `bulk_rewrite`. A capacity refusal is not an admission receipt. Retry the same intake ID with the same intent and a refreshed expected revision.
2. Compare expected revision with the committed head. On success allocate exactly `head + 1` in the same transaction. Reject a stale base, skipped revision, or conflicting concurrent commit as `stale_revision`. The caller rereads before proposing another mutation. Never adopt a revision from the caller.
3. Validate typed, schema-checked input and unique IDs. At the diff boundary apply the checks in the order below. Use deep structural equality, including field presence. With ID maps and ordered sequences the comparison takes O(retained rows + compared field bytes).
4. Atomically persist the accepted event, updated head, receipt and any intake admission under the same lock. Refusal leaves the journal, head, slots and receipts untouched. Project snapshots from this journal. Replaying a checkpoint plus its suffix must reproduce identical rows, occupied count and head. Claims read that head, include all retained IDs, check current trusted receipts and unresolved intake/loss, and bind release to the same revision.

| First matching diff condition | Code |
|---|---|
| Base differs from head or proposed successor differs from head + 1 | `stale_revision` |
| Candidate repeats any ID or appends an ID reserved by the migration loss manifest | `duplicate_id` |
| Old ID set is not a subset of new ID set, even if total lengths match | `dropped_item` |
| Old ordered IDs are not an exact prefix of new IDs | `reordered_item` |
| Any old row differs outside status/evidence/reason | `immutable_field` |
| Delta is anything except 1 tail append with no prior-row changes, or 1 real status transition with no append. Includes bulk updates, a fresh no-op, evidence-only edits and mixed operations | `bulk_rewrite` |
| Illegal lifecycle change or missing, stale or mismatched verifier receipt or cancellation reason | `invalid_transition` |
| Projected occupied count exceeds 50 | `cap_reached` |

For a status transition, allow `in_progress → completed/failed/cancelled` and `failed/completed → in_progress` for retries or stale success. Cancellation is terminal. Reopen clears obsolete evidence/reason from the projection and keeps it in the journal. Completion/failure requires a trusted pass/fail receipt bound to this scope, ID, immutable target and accepted revision. Cancellation requires a nonblank explanation, distinct same-scope replacement, unchanged target, and an acyclic chain ending in verified success. Current claim verification must revalidate receipts if required at a later revision, without editing historical items. A reopen or stale receipt invalidating a replacement must also account for every dependent cancellation when computing projected occupied slots. A verifier reporting stale evidence cannot itself admit more work. Suspend admissions while reconciliation is outstanding.

For each listed mutation refusal, return a normal tool result with `accepted=false`, `code`, committed `revision`, committed `occupied`, `cap=50`, and the scoped request/operation ID. Exact message template, decimal integers without padding:

```text
TODO-APPEND: REJECT code=<code> revision=<head> occupied=<occupied> cap=50
```

For example, at revision 70 with a full list the message is `TODO-APPEND: REJECT code=cap_reached revision=70 occupied=50 cap=50`. The tool invocation returns normally. Only the proposed state change is declined. There is no tool-dispatch hook or shell/communication restriction in this design.

## Migration and baseline seal

1. Under a scope lock, capture the current committed snapshot, earlier available revisions, retained-ID records and original owner requests. Preserve their provenance, ordered bytes or immutable references and SHA-256 digests. Record the last provable revision and observed gaps.
2. Produce a loss manifest with missing IDs, changed text or targets, displaced positions, source references, and the unknown interval. When the former list is unavailable, record `lost_ids=unknown` and `lost_count=unknown`. Absence of evidence supplies neither a zero count nor a completed status.
3. Preserve surviving rows in their observed order. Assign stable IDs/ordinals once where missing, retaining the raw-to-canonical mapping. Reconstruct only from attributable evidence. Disputed or missing criteria remain explicit reconciliation obligations. Preserve prior IDs as reserved even when only their identities survive. Unverified closures consume a slot until reconciled. If verified occupancy would exceed 50, keep the legacy snapshot intact in migration review and record real verified resolutions there until a legal baseline can be sealed. Never truncate to 50.
4. Only the authenticated migration operation may create the first baseline for that scope. Atomically seal its prior-head reference, migration revision, ordered rows, reserved IDs, source and loss-manifest digests, unresolved obligations, actor and timestamp. Use a unique baseline key with compare-and-swap. Repeat of the same migration yields the original receipt. Reject any competing or later reseal. Subsequent mutations start at the seal and use ordinary append/status rules. Recovering a known missing item uses an explicit linked reconciliation entry and a new ID, subject to the same cap. Preserve the loss manifest permanently. Until all obligations are reconciled against evidence or an explicit owner disposition, report only post-seal coverage and withhold a whole-task completion claim.

## Executable acceptance

Run the following command against this document. It checks the required sections and exact footer and executes 6 negative and 2 positive fixtures in memory. Exit 0 requires all checks to pass. Missing material, a wrong verdict or a malformed footer returns 1. This is a design reference for the diff over valid typed rows and authenticated lifecycle facts. Host persistence, receipt issuance, migration authority and deployed hooks are outside the executable model.

```sh
python3 -Ic 'import sys;d=open(sys.argv[1],encoding="utf-8").read();exec(d.split("```python\n",1)[1].split("\n```",1)[0])' /root/workspaces/tools/docs/codex-audit/20261212-w10/q1-append-only-todo.md
```

| Fixture | Input at the committed head | Expected |
|---|---|---|
| N1 | Remove B and substitute a fresh ID in the same position | dropped_item |
| N2 | Swap 2 retained rows, including a closed row | reordered_item |
| N3 | Correct a typo in the existing open title | immutable_field |
| N4 | In 1 proposal, close B and append C | bulk_rewrite |
| N5 | Use an earlier base for an otherwise valid tail append | stale_revision |
| N6 | Append an urgent request with 49 in progress and 1 failed | cap_reached, old head and 50 slots retained |
| P1 | Append P0 after a closed row and older P2 work | Physical prefix preserved, P0 selected first |
| P2 | At 50, close with a matching receipt, then admit waiting work at the new head | 50 → 49 → 50 occupied, 51 retained, original row and evidence available |

```python
from copy import deepcopy

codes = "stale_revision,duplicate_id,dropped_item,reordered_item,immutable_field,bulk_rewrite,invalid_transition,cap_reached"
command = d.split("\n```sh\n")[1].split("\n```")[0]
footer = f"APPEND-ONLY: cap=50 reject={codes} check={command} | fixtures=8"
required = {
    "Decision and contract": ("exactly 1 item", "immutable", "typo"),
    "Slots and priority": ("50 occupied slots", "awaiting admission", "50 to 49", "P0", "P3"),
    "Ordered-prefix diff and compare-and-swap": (*codes.split(","), "exact prefix", "head + 1"),
    "Migration and baseline seal": ("lost_count=unknown", "Atomically seal", "competing or later reseal"),
    "Executable acceptance": tuple(f"| {kind}{n} |" for kind, count in (("N", 6), ("P", 2))
                                   for n in range(1, count + 1)),
}
prose = d.split("\n```python\n")[0]
for heading, markers in required.items():
    section = prose.split("\n## " + heading + "\n", 1)[1].split("\n## ", 1)[0]
    assert all(marker in section for marker in markers), heading
assert d.splitlines()[-1] == footer

def row(key, priority=2, status="in_progress", **extra):
    return dict(id=key, content=key, target=key, priority=priority, status=status, **extra)

def slots(rows, unresolved=()):
    return sum(x["status"] in {"in_progress", "failed"} or x["id"] in unresolved for x in rows)

def verdict(old, new, head, base, successor, verified=(), reserved=(), unresolved=()):
    if base != head or successor != head + 1:
        return "stale_revision"
    before, after = ([x["id"] for x in rows] for rows in (old, new))
    if len(set(after)) != len(after) or (set(after) - set(before)).intersection(reserved):
        return "duplicate_id"
    if not set(before) <= set(after):
        return "dropped_item"
    if before != after[:len(before)]:
        return "reordered_item"
    mutable = {"status", "evidence", "reason"}
    def fixed(x):
        return {k: v for k, v in x.items() if k not in mutable}
    changes = [(a, b) for a, b in zip(old, new) if a != b]
    if any(fixed(a) != fixed(b) for a, b in changes):
        return "immutable_field"
    added = len(new) - len(old)
    if (added, len(changes)) == (1, 0):
        b = new[-1]
        valid = b["status"] == "in_progress" and not ({"evidence", "reason"} & b.keys())
    elif (added, len(changes)) == (0, 1) and changes[0][0]["status"] != changes[0][1]["status"]:
        a, b = changes[0]
        start, end = a["status"], b["status"]
        if end == "in_progress":
            valid = start in {"completed", "failed"} and not ({"evidence", "reason"} & b.keys())
        else:
            field = "reason" if end == "cancelled" else "evidence"
            valid = (start == "in_progress" and end in {"completed", "failed", "cancelled"}
                     and {"evidence", "reason"} & b.keys() == {field}
                     and (b["id"], b["target"], end, b[field], successor) in verified)
    else:
        return "bulk_rewrite"
    if not valid:
        return "invalid_transition"
    # unresolved comes from trusted verification of the projected replacement chains/closures.
    return "cap_reached" if slots(new, unresolved) > 50 else "ok"

class Ledger:
    def __init__(self, rows):
        self.rows, self.head = deepcopy(rows), 70

    def submit(self, new, *, base=None, verified=()):
        code = verdict(self.rows, new, self.head, self.head if base is None else base,
                       self.head + 1, verified)
        if code == "ok":
            self.rows = deepcopy(new)
            self.head += 1
        return code

ab = [row("A", status="completed", evidence="A-pass"), row("B")]
c = row("C", priority=0)
full = [row(str(i)) for i in range(49)] + [row("F", status="failed", evidence="F-fail")]
b_closed = dict(ab[1], status="completed", evidence="B-pass")
negative = [
    (ab, [ab[0], c], 70, "dropped_item"),
    (ab, ab[::-1], 70, "reordered_item"),
    (ab, [ab[0], dict(ab[1], content="corrected")], 70, "immutable_field"),
    (ab, [ab[0], b_closed, c], 70, "bulk_rewrite"),
    (ab, ab + [c], 69, "stale_revision"),
    (full, full + [c], 70, "cap_reached"),
]
for old, proposed, base, expected in negative:
    journal = Ledger(old)
    assert journal.submit(proposed, base=base) == expected
    assert (journal.rows, journal.head, slots(journal.rows)) == (old, 70, slots(old))

journal = Ledger(ab)
assert journal.submit(ab + [c]) == "ok"
assert journal.rows == ab + [c] and journal.head == 71
work = [x for x in journal.rows if x["status"] == "in_progress"]
assert [x["id"] for x in sorted(work, key=lambda x: x["priority"])] == ["C", "B"]

journal = Ledger(full)
closed = dict(full[0], status="completed", evidence="0-pass")
assert journal.submit([closed] + full[1:], verified={("0", "0", "completed", "0-pass", 71)}) == "ok"
assert slots(journal.rows) == 49
assert journal.submit(journal.rows + [c], base=71) == "ok"
assert (journal.head, slots(journal.rows), len(journal.rows)) == (72, 50, 51)
assert journal.rows == [closed] + full[1:] + [c]
assert len(negative) == 6
print("6 negative and 2 positive fixtures passed")
```

APPEND-ONLY: cap=50 reject=stale_revision,duplicate_id,dropped_item,reordered_item,immutable_field,bulk_rewrite,invalid_transition,cap_reached check=python3 -Ic 'import sys;d=open(sys.argv[1],encoding="utf-8").read();exec(d.split("```python\n",1)[1].split("\n```",1)[0])' /root/workspaces/tools/docs/codex-audit/20261212-w10/q1-append-only-todo.md | fixtures=8
