# Atom 80.328: apply revised DIFF 4H

## Goal
Builder: in /tmp/opencode/kint-fresh/src/SyncEngine.php (clean main 7e8be89) apply section BEGIN DIFF 4H / END DIFF 4H from /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.327-designer-4h-ci-fix.md. Verify anchors; FAIL on mismatch. No commit/push.

## Allowed files
Only /tmp/opencode/kint-fresh/src/SyncEngine.php; read-only artifact 04-designer-atom-80.327*.md.

## Contract
1) Quote anchors.
2) Apply DIFF 4H exactly.
3) php -l exit 0; grep -n '\$pendingPaymentAttempts' showing at least one read; git diff --numstat HEAD <=80 one file; quote diff; state numstat.
4) PASS/FAIL.

## Checks
php -l; property read; numstat <=80; diff quoted; PASS/FAIL.

## Prohibitions
No other files, no tests, no network, no commit/push, no secrets.

## Fail condition
Syntax error, unused property, >80 lines, unrelated change.

## Roadmap
- [ ] Apply revised DIFF 4H
- [ ] Verify php -l, read usage, numstat
