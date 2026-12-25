# Atom 80.251: apply executable PDF patch (finishCommentEvent attachment proof)

## Goal
Builder: in /tmp/opencode/kint-fresh/src/SyncEngine.php (current main after 5d) apply the 22-line patch from analyst artifact 06-analyst-atom-80.205-analyst-pdf-patch.md lines 24-68: add `bool $hasPdfAttachment = false` to finishCommentEvent, write pdf state 'attached' only when commentId>0 and $hasPdfAttachment else 'pending' (and only when pendingPdfState alias set), and at the batch_result_success alias pass computed hasPdfAttachment from $command['params']['fields']['FILES'] non-empty. Locate anchors by grep because lines shifted. No commit/push.

## Allowed files
Only /tmp/opencode/kint-fresh/src/SyncEngine.php; read-only artifact 06-analyst-atom-80.205-analyst-pdf-patch.md at /root/workspaces/tools/docs/codex-audit/20261221/.

## Contract
1) Quote fresh anchors around finishCommentEvent and its batch_result_success call site.
2) Apply the minimal patch (about 16 additions / 6 deletions); no other change.
3) php -l src/SyncEngine.php exit 0; git diff --numstat HEAD <=80 changed lines, only this file; quote full diff. State actual numstat. PASS/FAIL.

## Checks
php -l; numstat <=80; diff quoted; PASS/FAIL.

## Prohibitions
No other files, no tests, no network, no commit/push, no secrets.

## Fail condition
Syntax error, >80 lines, unrelated change, missing behavior.

## Roadmap
- [ ] Quote anchors and apply finishCommentEvent patch
- [ ] Verify php -l and numstat <=80
