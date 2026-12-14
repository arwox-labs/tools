# Passport 2026-12-14 — todo-closure acceptance (read-only verifier session, re-verify after f03baba)

Repo: /root/workspaces/tools, branch `codex/todo-closure`, commit `f03baba` (`f03baba2b219719a406886daba41b52cf5636c8a`, `fix(git-sync-test): fixtures skip global hooks; exit code follows failures`). Every command re-run in this session; verbatim output quoted. Verdicts: пройдено = PASS, провалено = FAIL.

## 1. git-sync-test (re-verify after f03baba)

Command: `cd /root/workspaces/tools && out=$(./bin/git-sync-test 2>&1); rc=$?; echo "rc=$rc"; tail -1; PASS/FAIL counts`

```
rc=0
summary: Summary: 32 cases, 32 passed, 0 failed
PASS_lines=32
FAIL_lines=0
no FAIL lines
```

Verdict: PASS (пройдено) — rc=0, 32 passed, 0 failed. Previous failure (rc=1, 6 FAIL cases) is fixed by f03baba.

## 2. todo-gate-test (full suite)

Command: `cd /root/workspaces/tools && ./bin/todo-gate-test | grep "tests=" | tail -1`

```
A5 codes=8 fixtures=8 tests=448/0
```

Verdict: PASS (пройдено) — `tests=448/0`, 0 failed.

## 3. todo-gate-test --closure

Command: `cd /root/workspaces/tools && ./bin/todo-gate-test --closure | tail -1`

```
closure=13 passed=13 failed=0
```

Verdict: PASS (пройдено).

## 4. project-init-run-test

Command: `cd /root/workspaces/tools && ./bin/project-init-run-test 2>&1 | tail -1`

```
project-init-run-test: 65 passed, 0 failed
```

Verdict: PASS (пройдено).

## 5. contour-check verify-dedup-ratchet

Command: `cd /root/workspaces/tools && ./bin/contour-check verify-dedup-ratchet; echo rc=$?`

```
DUP_BASELINE_STALE 0
rc=0
```

Verdict: PASS (пройдено).

## 6. sandbox-janitor self-test (regression)

Command: `cd /root/workspaces/tools && bash scripts/pm2/sandbox-janitor.sh --self-test >/dev/null 2>&1; echo "janitor_rc=$?"`

```
janitor_rc=0
```

Verdict: PASS (пройдено).

## 7. Ship gate

Commands: `git status --porcelain | wc -l`, `git rev-list --left-right --count origin/codex/todo-closure...HEAD`

```
1
0	0
```

The single porcelain line is this passport file itself (untracked, intentionally not committed per read-only mandate): `?? docs/passport/20261214-todo-closure.md`. Branch is in sync with origin (0 0).

Verdict: PASS (пройдено) — no code changes pending; only the passport artifact.

## 8. Behavioural spot-checks (scratch DB, live database untouched) — unchanged from first pass

Scratch dir `/root/workspaces/projects/.agent-work/verify-out/`, harness `spotcheck.py`, `TODO_GATE_DB` scratch sqlite, claims DB redirected via patched `sqlite3.connect`; nothing under `tools/state/` was written.

```
CASE: close item without new id -> expect allow
  rc=0 out='' err=''
CASE: append new cancelled item -> expect invalid_transition
  rc=1 out='' err='TODO-GATE: DENY reason=invalid_transition'
CASE: completed item without evidence -> expect evidence_required
  rc=1 out='' err='TODO-GATE: DENY reason=evidence_required'
```

Verdict: PASS (пройдено) — all 3 required behaviours observed.

## Notes

- No files modified besides this passport; no commits made.
- Side observation (unfixed, read-only mandate): the live todo-gate plugin denies `todowrite` closure in this verifier session (`DENY reason=evidence_required` / `dropped_item`); the harness tool schema cannot carry evidence receipts.

PASSPORT: PASS
