# Atom 80.341: apply revised DIFF 4H on clean main

## Goal
Builder: in /tmp/opencode/kint-fresh/src/SyncEngine.php (clean tree at main 7e8be89 after reset) apply section BEGIN DIFF 4H / END DIFF 4H from /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.327-designer-4h-ci-fix.md (revised 4H without unused $pendingPaymentAttempts property). Verify anchors; FAIL on mismatch. No commit/push.

## Allowed files
Only /tmp/opencode/kint-fresh/src/SyncEngine.php; read-only artifact 04-designer-atom-80.327*.md.

## Contract
1) Quote clean status (`git diff --numstat HEAD` empty) and anchors.
2) Apply revised DIFF 4H exactly; no unrelated change.
3) php -l exit 0; git diff --numstat HEAD <=80 changed lines only this file; quote full diff; state numstat.
4) PASS/FAIL.

## Checks
php -l; numstat <=80; diff quoted; PASS/FAIL.

## Prohibitions
No other files, no tests, no network, no commit/push, no secrets.

## Fail condition
Syntax error, >80 lines, unrelated change, non-applicable diff.

## Roadmap
- [ ] Apply revised DIFF 4H on clean tree
- [ ] Verify php -l and numstat
