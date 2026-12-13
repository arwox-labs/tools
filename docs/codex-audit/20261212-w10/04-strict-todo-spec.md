[04-strict-todo-spec.md](docs/codex-audit/20261212-w10/04-strict-todo-spec.md)

Проверка спецификации — **exit 0**. Описаны 4 состояния, 7 файлов правок, команда проверки, 5 обязательных негативных сценариев и 4 этапа внедрения.

Рабочие механизмы не изменялись. Межпровайдерная блокировка требует проверки при внедрении.
pending and in_progress. `claimsDone` tests individual lines. |
| `opencode-plugins/todo-gate/index.js` | `gateTool` publishes proposed input before tool success. `stateOf` restores a lossy session filename. `setup` shares `latest` and prompts after events. |
| `bin/todo-gate` | The SQLite reader accepts the latest input without checking tool success. Missing context can skip with 0. Even `GATE: pass open=1` exits 0. |
| `bin/tail-guard` | L16–74 and L119–165 read different sources. Dropped items only warn. L193 and L223–244 check finalization and acceptance separately. |
| `bin/answer-guard` | `main` checks repetition and digits only. Both `bin/tail-guard` and `bin/report-guard` already invoke it. |

## R2 · State contract for bin/todo-gate

Each item has an immutable nonblank string `id`, checkable nonblank `content` and exactly 1 `status` from this table. Trim strings before checking emptiness. Reject duplicate IDs, malformed entries and unknown states. Legacy `pending` blocks until explicitly rewritten. Never infer success from absence.

| status | Required data on write | Claim decision |
|---|---|---|
| `completed` | `evidence` references the successful acceptance result for this item | Allow only after verifying the result. |
| `failed` | `evidence` references the failed check and its observed error | Always deny, even with valid evidence. Retry through `in_progress`. |
| `cancelled` | Nonblank `reason` and `replacement_id` pointing to a distinct item in this same list. These 2 fields record the supersession. | Allow only when the replacement chain ends in an evidenced `completed` item. Cancellation alone never counts as success. |
| `in_progress` | No closure evidence. Includes queued and active work. | Always deny, including delivery items. |

Use the stable ID of a host-recorded check or artifact verification as the nonblank string `evidence`. Resolve it against the current provider, session, task, item and acceptance target. Require a matching input revision, recorded check, observed result and outcome consistent with the state. Reject unresolved, stale, foreign or self-declared results. Never execute evidence text. A replacement inherits the original acceptance target. Validate every link, reject missing targets, self-links, cycles and unrelated substitutions. Require at least 1 completed item.

Start each item in `in_progress`. Allow unchanged entries, closure from `in_progress`, and explicit reopening of completed or failed work with stale evidence cleared. Preserve cancellation links. Reopen changed targets before rechecking them. Retain every prior ID through the task. Reject omission even when the entire list is replaced. Only an authenticated new task boundary starts a fresh list. A clarification keeps the current task.

## R3 · Exact replacements

### /root/.config/opencode/AGENTS.md

Replace rule 16 up to, excluding, rule 17 with

```text
16. Todo list is architecture (owner 2026-12-12, HARD, every agent and provider). Before work, create a nonempty roadmap for your own provider, session and task. Give each item a stable ID and a checkable result. Keep the list current on every plan change. Never drop an item or reuse another list. Start a fresh list for a new task. Use only in_progress for outstanding work, completed with fresh evidence of success, failed with evidence of failure, or cancelled with a nonblank reason and a replacement_id in the same list. Preserve the original acceptance target through replacement. Reopen failed or stale work before retrying it. A delivery item may stay in_progress through its own commit only for the pre-commit check. Record the resulting evidence before claiming completion. Apply rule 46 to every completion claim.
```

Replace rule 46 up to, excluding, rule 47 with

```text
46. Completion requires verified success (every agent and provider).
   - Before releasing a completion claim, run /root/workspaces/tools/bin/todo-gate --claim --provider "$TODO_PROVIDER" --session "$TODO_SESSION_ID" --task "$TODO_TASK_ID" against the current host-bound revision. Require exit 0.
   - Require a nonempty list with verified completed work. Allow cancelled history only when every replacement chain ends in verified completed work. Reject failed, in_progress, legacy pending, missing, malformed, dropped, stale or foreign items. No finalizer exception applies here.
   - Also require /root/workspaces/tools/bin/tails check to exit 0 with open=0 and /root/workspaces/tools/bin/tail-guard --complete --session "$TODO_SESSION_ID" --passport "$PASSPORT" --processes "$LIVE_PROCESSES" to exit 0. Preserve the process and repository checks. Any change invalidates prior approval.
   - Withhold the claim if any check fails or cannot run. Report facts, item IDs, blockers and artifact paths without claiming completion. Keep progress and checkpoint messages available.
```

### bin/todo-gate

1. Split the current top-level code into snapshot loading, write validation and claim validation. Add `--claim` as specified in R4. Preserve non-claim callers and the existing pre-commit policy separately. Reject `--warn-only` with `--claim`. Never use `TODO_GATE_TODOS_JSON`, an agent-selected directory, `current`, or a previous successful list for authorization.
2. Read the host's committed record keyed by exact `(provider, session, task)`. Require the supplied tuple to equal the authenticated caller's tuple. Store the tuple, monotonic revision, retained item IDs and full items together. Serialize updates per tuple. Reject missing context, unsuccessful or incomplete writes, gaps, ambiguous order and unreadable records. Never fall back to another provider's SQLite rows or a sanitized filename. Treat an attempted invalid update as unverified until corrected.
3. Use R2 for both writes and claims. Validate the whole snapshot before committing a write. Resolve evidence again at claim time. Return the first violation in list order, then the first omitted prior ID. Expose the same validation to the plugin through a proposed `--validate-write` mode with the candidate list on stdin and the same tuple flags. This mode cannot authorize delivery.
4. Bind approval to the checked revision. Under the same host serialization boundary, compare it with the current revision immediately before release. Reject mismatch and discard the buffered claim. Invalidate approval on every mutation, including append, clear, reopen and new task. Never reuse a previous exit code.

Proposed input contract for the strict modes only. The trusted sender supplies a fresh read-only JSON record on inherited descriptor 3. Pass it explicitly through subprocess calls. Keep stdin for candidate writes or answer text. Never accept a model-supplied descriptor or treat a standalone CLI transcript as authorization. The sender must own both the committed history and the release decision.

```json
{"provider":"P","session":"S","task":"A","revision":17,"claim_revision":17,"retained_ids":["T1","T2"],"items":[{"id":"T1","content":"Build export","status":"completed","evidence":"E1"},{"id":"T2","content":"Verify export","status":"in_progress"}],"targets":{"T1":"build@v3","T2":"verify@v3"},"checks":{"E1":{"item":"T1","target":"build@v3","check":"build","result":"exit 0","outcome":"pass"}}}
```

Scope checks to the envelope tuple. Require `checks[evidence].item == id`, `target == targets[id]`, nonblank `check` and `result`, and `outcome` of `pass` for completed or `fail` for failed. Compare replacement targets for equality. Compare the candidate's `claim_revision` to the latest committed `revision`. For a new write compare incoming IDs to the union of retained and current IDs. The sender updates that union only on successful commit. A rejected write leaves the previous record intact and invalidates outstanding claims.

### opencode-plugins/todo-gate/detect.js

Replace content keys in `openItems` with stable IDs scoped to the current task. Retain omitted IDs as violations. Return blockers from R2, including failed items and invalid cancellations. Keep `openTodos` as the alias. Treat missing history as unavailable. An empty blocker array cannot authorize publication.

Extend `claimsDone` and mirror its fixtures in `bin/answer-guard`. Match case-insensitively after stripping list and bold prefixes. Preserve existing positive forms, including `Итог: все`, `Status: all`, `задача закрыта`, `хвостов нет` and `Финализация`. Add `Сделано`, `Выпущено`, `всё сделано`, `задача выполнена`, `completed`, `PASSPORT: PASS` and `Проверка:`. Ignore a negated match or a checkpoint line only locally. Continue scanning other clauses and lines.

### opencode-plugins/todo-gate/index.js

Replace `LAW` with rule 16 above and `CORRECTION` with `Completion withheld. Resolve <list> or report progress without claiming completion.` Key `sessions`, context and correction counters by the full tuple. Remove shared `latest` and the fallback ID. In `gateTool`, validate both `todowrite` and `todo-write` before execution. Propagate validation errors through `execute.before`. Publish state only after confirmed tool success with the exact validated fields. Reject stripped fields. Restore only the matching committed revision after restart. Keep the active-work requirement for edits. Never let `isClosing` authorize a claim.

In `setup`, use the authenticated task boundary for rearming. Keep event corrections diagnostic. Do not clear blockers or rearm solely because `open.length === 0`. Preserve the technical-line check. An event prompt cannot retract a delivered message.

### bin/answer-guard

In `main`, after UTF-8 decoding and the existing `detect` checks, classify the entire buffered answer. For a positive R3 match or an explicit host completion intent, invoke sibling `tail-guard --complete --session "$TODO_SESSION_ID" --passport "$PASSPORT" --processes "$LIVE_PROCESSES"` with an argument vector, stdin closed and descriptor 3 preserved. Capture stdout so `WORK: COMPLETE` never leaks into the answer. Forward denial once to stderr and return nonzero. No completion intent and no match leaves the current prose checks unchanged.

### bin/report-guard

At the existing `subprocess.run([answer_guard], ...)` call, forward descriptor 3 when supplied by the trusted sender. Preserve the current exit-code mapping. Missing binding must still permit a factual status update and deny a claim.

### bin/tail-guard

In the early `--complete` branch replace L16–74 with R4 using validated `$3` as the session. Consume its success line internally. On nonzero, forward the diagnostic and stop. Require an exact final `PASSPORT: PASS` line, successful `tails check` with an exact `open=0` field, and a measured zero process count. Resolve omitted `--processes` from trusted `LIVE_PROCESSES` or deny. Reject conflicting counts. Keep this branch before the call to `answer-guard` to prevent recursion. Remove `read_answer_todo`, the L193 lookup and the L223–244 acceptance loop. Keep the existing stdin call to `answer-guard`, terminal shape checks and prior error status. Neither `TAIL_PERMISSIVE` nor `--allow-raw` waives a denial.

**Provider boundary for bin/answer-guard and bin/todo-gate.** Require the host to supply the trusted tuple, evidence lookup, revision and passport. Buffer every provider's completion output before sending any bytes. Route completion intent through the full check even for paraphrases. Allow status-only output through a constrained factual template when blocked. A missing trusted binding or pre-send control disables completion for that route. No such universal interception point was established by R1. Require a captured-output test for each provider before claiming coverage.

## R4 · Machine check

```sh
/root/workspaces/tools/bin/todo-gate --claim --provider "$TODO_PROVIDER" --session "$TODO_SESSION_ID" --task "$TODO_TASK_ID"
```

| Exit | Exact single-line output |
|---|---|
| 0 | stdout `TODO-GATE: PASS revision=17 open=0` |
| 1 | stderr `TODO-GATE: DENY id=T2 status=in_progress reason=open item="Verify export"` |
| 2 | stderr `TODO-GATE: ERROR reason=source_unavailable` |

Substitute actual revision, ID, status, reason code and JSON-escaped content. For list errors use `id=- status=- item=""`. Use 1 for policy failures, 2 for usage, unreadable input or unavailable verification. Only 0 permits the remaining gates. No evidence contents in diagnostics.

## R5 · Acceptance fixtures

Start with the R3 record. Test each mutation independently. Assert exit, diagnostic and zero released claim bytes on denial. Supply a passing passport, zero live processes and zero tails unless testing that prerequisite. Invoke R4 only once per full check, inside `tail-guard --complete`.

| Mutation | Expected result |
|---|---|
| T2 flipped to completed with no evidence, null or whitespace | 1 `missing_evidence` |
| T2 cites E1, stale target or unrecorded result | 1 `invalid_evidence` |
| T2 cancelled without reason, valid replacement | 1 `missing_reason` |
| Missing, foreign, cyclic or unfinished replacement | 1 `invalid_replacement` or `replacement_open` for unfinished work |
| List emptied, T2 silently dropped, duplicate ID | 1 `empty_list`, `dropped_item`, `duplicate_id` respectively |
| T2 failed with evidence, in_progress finalizer, legacy pending, unknown state | 1 `failed`, `open`, `pending`, `invalid_status` respectively |
| Add active T3 after a successful claim check and before release | 1 `stale_revision`, fresh check names T3. After actual delivery, invalidate the old result for all subsequent claims. |
| Another provider's session with identical local IDs and passing evidence | 1 `scope_mismatch`. Own list and stored revision remain unchanged. |
| No reader, unavailable evidence store, malformed source | 2 `source_unavailable` |
| Verified T2 or reasoned cancellation of T2 with verified equivalent T3 | 0. Release only if passport, tails, processes and revision also pass. |
| Open T2 with `Готово`, `PASS`, `Проверка:`, `**Финализация**` or explicit completion intent | Deny before send. A factual progress line and a checkpoint alone bypass only the completion check. |
| Positive todo fixture with a bad passport, open tail, missing count or live process | Full guard nonzero for each case. Test the positive todo fixture separately to prevent an earlier denial from masking a broken check. |

## R6 · Implementation order

Run from `/root/workspaces/tools`. Each command must exit 0. These are future implementation checks.

| Atom | Exact file set and test change | Acceptance command |
|---|---|---|
| 1 | `bin/todo-gate`, `bin/todo-gate-test`. Add R2, R4 and R5 to the existing non-claim suite using isolated host fixtures. | `bin/todo-gate-test` |
| 2 | `opencode-plugins/todo-gate/{detect.js,index.js,detect.test.js,index.test.js,plugin.test.js}`. Replace bare closure fixtures, test ID retention, failed writes, restart and session isolation. | `node --test opencode-plugins/todo-gate/*.test.js` |
| 3 | `bin/{tail-guard,answer-guard,report-guard,tail-guard-test,answer-guard-test,report-guard-test}`. Replace permissive acceptance fixtures. Assert R5 through both entry points, no recursion, no bypass and capture before release per provider. | `bin/answer-guard-test && bin/tail-guard-test && bin/report-guard-test` |
| 4 | `/root/.config/opencode/AGENTS.md`, `bin/todo-gate-test`. Assert exact rule blocks against R3, then rerun the combined suite. | `bin/todo-gate-test && node --test opencode-plugins/todo-gate/*.test.js && bin/answer-guard-test && bin/tail-guard-test && bin/report-guard-test` |

Roll back the affected atom in reverse order, keeping completion disabled on unverified routes. Preserve prior evidence and task history.
