# Atom 80.299: apply atom 5a from designer diff on clean main

## Goal
Builder: in /tmp/opencode/kint-fresh/src/SyncEngine.php (clean tree at main 2a2c3d5 after reset) apply the exact unified diff from /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.284-designer-5a-patch.md implementing atom 5a.1-5a.3 (designer states 62 additions, 14 deletions). The tree was reset and is clean. No commit/push.

## Allowed files
Only /tmp/opencode/kint-fresh/src/SyncEngine.php; read-only artifacts 04-designer-atom-80.284*.md, 04-designer-atom-80.206*.md, 06-analyst-atom-80.190*.md in /root/workspaces/tools/docs/codex-audit/20261221/.

## Contract
1) Quote `git -C /tmp/opencode/kint-fresh diff --numstat HEAD` showing empty before edit, and anchors.
2) Apply exact designer diff; no unrelated edit.
3) php -l src/SyncEngine.php exit 0; git diff --numstat HEAD <=80 changed lines only this file; quote full diff; state actual numstat.
4) PASS/FAIL.

## Checks
php -l; numstat <=80; diff quoted; PASS/FAIL.

## Prohibitions
No other files, no tests, no network, no commit/push, no secrets.

## Fail condition
Syntax error, >80 lines, unrelated change, non-applicable diff.

## Roadmap
- [ ] Confirm clean tree and apply designer diff
- [ ] Verify php -l and numstat <=80
