# Acceptance passport for the 9 gate suites

Run the 9 gate suites sequentially and verify their exit codes, the sentinel isolation of `todo-required-test`, and the worktree state relative to `origin/main`.

## Commands and observed output

### 1. Initial worktree status and divergence

```bash
cd /root/workspaces/tools && git status --porcelain && git rev-list --left-right --count origin/main...HEAD
```

```text
 M bin/answer-guard
 M bin/answer-guard-test
?? docs/passport/20261214-todo-required-sentinel-isolation.md
0	0
```

### 2. Global sentinel before the run

```bash
ls -l /root/workspaces/tools/state/gate.off
```

```text
-rw-r--r-- 1 root root 0 Dec 14 17:26 /root/workspaces/tools/state/gate.off
```

### 3. Standalone todo-required-test

```bash
cd /root/workspaces/tools/bin && ./todo-required-test; echo EXIT=$?
```

```text
TODO-REQUIRED[WARN] gate_unavailable
todo-required-test: 36 passed, 0 failed
EXIT=0
```

### 4. Sequential suite run

```bash
cd /root/workspaces/tools/bin && for t in architect-gate-test atom-gate-test todo-required-test todo-gate-test shell-visible-test claim-guard-test prepush-guard-test hooks-no-block-test tail-guard-test; do timeout 400 ./$t >/dev/null 2>&1; echo "$t EXIT=$?"; sleep 2; done
```

```text
architect-gate-test EXIT=0
atom-gate-test EXIT=0
todo-required-test EXIT=0
todo-gate-test EXIT=0
shell-visible-test EXIT=0
claim-guard-test EXIT=0
prepush-guard-test EXIT=0
hooks-no-block-test EXIT=1
tail-guard-test EXIT=0
```

### 5. Isolated reruns

```bash
cd /root/workspaces/tools/bin && for attempt in 2 3; do timeout 400 ./hooks-no-block-test; echo "hooks-no-block-test attempt $attempt EXIT=$?"; done
```

```text
PASS: /root/workspaces/tools/git-hooks/dispatch contains 0 delegation-gate references
PASS: /root/workspaces/projects/.githooks/pre-commit contains 0 delegation-gate references
PASS: bash -n passes on both hooks
fatal: cannot lock ref 'refs/heads/test/hooks-noblock-2228': unable to create directory for /root/workspaces/git-dirs/agent-contour.git/refs/heads/test/hooks-noblock-2228
FAIL: pre-commit must exit 0 with no staged changes
hooks-no-block-test: 3 passed, 1 failed
hooks-no-block-test attempt 2 EXIT=1
PASS: /root/workspaces/tools/git-hooks/dispatch contains 0 delegation-gate references
PASS: /root/workspaces/projects/.githooks/pre-commit contains 0 delegation-gate references
PASS: bash -n passes on both hooks
fatal: cannot lock ref 'refs/heads/test/hooks-noblock-2237': unable to create directory for /root/workspaces/git-dirs/agent-contour.git/refs/heads/test/hooks-noblock-2237
FAIL: pre-commit must exit 0 with no staged changes
hooks-no-block-test: 3 passed, 1 failed
hooks-no-block-test attempt 3 EXIT=1
```

### 6. Final worktree status

```bash
cd /root/workspaces/tools && git status --porcelain
```

```text
 M bin/answer-guard
 M bin/answer-guard-test
?? docs/passport/20261214-todo-required-sentinel-isolation.md
```

### 7. Final divergence

```bash
cd /root/workspaces/tools && git rev-list --left-right --count origin/main...HEAD
```

```text
0	0
```

### 8. Global sentinel after the run

```bash
ls -l /root/workspaces/tools/state/gate.off
```

```text
ls: cannot access '/root/workspaces/tools/state/gate.off': No such file or directory
```

## Acceptance criteria

| Criterion | Result | Evidence |
|---|---|---|
| 9 of 9 suites exit 0 | FAIL | 8 of 9 exited 0. `hooks-no-block-test` exited 1 on all 3 attempts. |
| `todo-required-test` reports 36 passed and runs independently of the global sentinel | PASS | The standalone check recorded 36 passed, 0 failed and exit 0 after the global sentinel was observed present. The suite routes its sentinel checks through a temporary fixture in `bin/todo-required-test`. |
| Worktree is clean except for this passport and level with `origin/main` | FAIL | Both divergence checks returned `0 0`. Both status checks listed pre-existing changes to `bin/answer-guard` and `bin/answer-guard-test`. |

## Reruns and observations

The 2 isolated reruns of `hooks-no-block-test` each exited 1. Both reported that Git could not create the temporary test branch ref in `/root/workspaces/git-dirs/agent-contour.git`. The branch creation error prevented the pre-commit runtime check from running.

The global sentinel was present before the run and missing at the final check. The captured output does not establish when or why it disappeared.

PASSPORT: FAIL: hooks-no-block-test exited 1 on all 3 attempts and the worktree had pre-existing changes
