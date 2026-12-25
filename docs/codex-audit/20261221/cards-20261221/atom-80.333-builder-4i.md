# Atom 80.333: apply DIFF 4I (4i)

## Goal
Builder: in /tmp/opencode/kint-fresh/src/SyncEngine.php (clean main with prior series diffs) apply section BEGIN DIFF 4I / END DIFF 4I from /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.327-designer-4h-ci-fix.md. Verify anchors; FAIL on mismatch. No commit/push.

## Allowed files
Only /tmp/opencode/kint-fresh/src/SyncEngine.php; read-only artifact 04-designer-atom-80.327*.md.

## Contract
1) Quote anchors.
2) Apply DIFF 4I exactly; no unrelated change.
3) php -l exit 0; git diff --numstat HEAD <=80 changed lines only this file; quote diff; state numstat.
4) PASS/FAIL.

## Checks
php -l; numstat <=80; diff quoted; PASS/FAIL.

## Prohibitions
No other files, no tests, no network, no commit/push, no secrets.

## Fail condition
Syntax error, >80 lines, unrelated change, non-applicable diff.

## Roadmap
- [ ] Apply DIFF 4I and quote anchors
- [ ] Verify php -l and numstat
