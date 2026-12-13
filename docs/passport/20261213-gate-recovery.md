# Gate recovery passport — 2026-12-13

Atom: `gate-recovery-passport-writable`.
Working directory: `/root/workspaces/tools`.
Scope: 4 test suites, read-only status inspection, and this passport only.

| Check | Observed value | Verdict |
| --- | --- | --- |
| R1: Node todo-gate suite | 1 passed, 0 failed; suite exit 0 | PASS |
| R2: todo-gate-test | 67 passed, 0 failed; suite exit 0 | PASS |
| R3a: tail-guard-test | tail-complete: 36 passed, 0 failed; terminal: 7 passed, 0 failed; suite exit 0 | PASS |
| R3b: answer-guard-test | 74 passed, 0 failed; suite exit 0 | PASS |
| R4: working directory | `/root/workspaces/tools` | PASS |
| R4: git status count before passport write | `3`; pre-existing entries, no clean-tree claim | PASS |
| R4: session availability | `GATE[session]: source_unavailable` absent from all 4 complete verification logs; 4 suite exits 0 | PASS |
| Writable temp environment | `test -w /tmp` returned 0 and printed `/tmp writable: yes`; all 4 suites completed without temp errors | PASS |

Environment errors: 0 observed; product test failures: 0 observed. No failure was reclassified. Expected `TODO-GATE: DENY` fixture output is accompanied by passing assertions.

## Requested command output

`node --test opencode-plugins/todo-gate/ 2>&1 | tail -6`

```text
ℹ pass 1
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 61.618657
```

`bash bin/todo-gate-test 2>&1 | tail -2`

```text
todo-gate-test: 67 passed, 0 failed
```

`bash bin/tail-guard-test 2>&1 | tail -3`

```text
tail-complete TODO_GATE_BYPASS=1 exit=1 stdout_bytes=0 stderr=TODO-GATE: DENY id=T2 status=in_progress reason=open item="Verify export"
tail-complete-test: 36 passed, 0 failed
tail-guard-test (terminal): 7 passed, 0 failed
```

`python3 bin/answer-guard-test 2>&1 | tail -2`

```text
answer-guard TODO_GATE_BYPASS=1 exit=1 stdout_bytes=0 stderr=TODO-GATE: DENY id=T2 status=in_progress reason=open item="Verify export"
answer-guard-test: 74 passed, 0 failed
```

`pwd`

```text
/root/workspaces/tools
```

`git status --porcelain | wc -l`

```text
3
```

The 4 suites were additionally executed with complete combined output captured in memory. All returned 0; each complete log had 0 occurrences of `GATE[session]: source_unavailable`. This establishes the availability observation beyond the requested truncated output.

R1–R4: executed and observed. R5: recorded here. R6: final line read back and printed by the passport validation command.

PASSPORT: PASS: 8 checks, 0 failed
