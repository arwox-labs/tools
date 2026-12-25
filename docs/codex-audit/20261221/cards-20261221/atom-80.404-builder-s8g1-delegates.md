# Atom 80.404: restore reflection delegates flagged by reviewer 80.402

## Goal
Builder: do NOT run git mutations; edit /tmp/opencode/kint-main-395 files (current PR #653 content). Reviewer 80.402 failed the PR with reason REFLECTION_REGRESSION: existing tests call SyncEngine::timelineCommentExists() and SyncEngine::attachInvoicePdf() via ReflectionMethod. Read design draft /root/workspaces/tools/docs/codex-audit/20261221/09-stage8-group1-engine.diff around its kept methods (it restores both as thin delegates `return $this->paymentSync->...`) and artifact 10-reviewer-atom-80.402-reviewer-s8g1-fix.md. Restore both private methods in src/SyncEngine.php with their exact original signatures and PHPDoc, bodies delegating to PaymentSync. Keep the earlier PHPStan fixes intact (7 findings must stay resolved). If PHPStan would report method.unused for a private delegate referenced only by tests, add a narrow inline `@phpstan-ignore method.unused` comment on the method line explaining existing tests call it via reflection. Quote php -l, wc -l for both files, and the restored method bodies. No tests, no KINT calls, no secrets. End with PASS or FAIL line.

## Allowed files
/tmp/opencode/kint-main-395/src/SyncEngine.php, src/PaymentSync.php.

## Contract
1) Quote reviewer blocking finding.
2) Restore both delegates per draft.
3) Quote php -l, wc -l, restored bodies.
4) PASS/FAIL.

## Checks
Both delegates restored with exact signatures, PaymentSync <=800 lines, php -l clean; PASS/FAIL.

## Prohibitions
No git mutations, no tests, no KINT calls, no secrets, no other files.

## Fail condition
Syntax error or delegate signature mismatch.

## Roadmap
- [ ] Read draft delegate bodies and reviewer finding
- [ ] Restore delegates and quote evidence
