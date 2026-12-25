# Atom 80.305: apply DIFF 4H

## Goal
Builder: in /tmp/opencode/kint-fresh/src/SyncEngine.php (clean main) apply the unified diff in section BEGIN DIFF 4H / END DIFF 4H of /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.304-designer-4h4i5a-diffs.md. Verify anchors before edit; if it does not apply, FAIL with exact mismatch. No commit/push.

## Allowed files
Only /tmp/opencode/kint-fresh/src/SyncEngine.php; read-only artifact 04-designer-atom-80.304*.md.

## Contract
1) Quote anchors.
2) Apply DIFF 4H exactly; no unrelated change.
3) php -l exit 0; git diff --numstat HEAD <=80 changed lines only this file; quote diff; state numstat.
4) PASS/FAIL.

## Checks
php -l; numstat <=80; diff quoted; PASS/FAIL.

## Prohibitions
No other files, no tests, no network, no commit/push, no secrets.

## Fail condition
Syntax error, >80 lines, unrelated change, non-applicable diff.

## Roadmap
- [ ] Apply DIFF 4H and quote anchors
- [ ] Verify php -l and numstat
