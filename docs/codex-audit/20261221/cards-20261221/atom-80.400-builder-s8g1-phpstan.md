# Atom 80.400: fix PHPStan errors of group 1 transfer (PR #653)

## Goal
Builder: do NOT run git mutations; edit files in /tmp/opencode/kint-main-395 (current PR #653 content). CI Gate failed with 7 PHPStan errors; fix them preserving behavior exactly:
1) src/SyncEngine.php: delete duplicate unused methods timelineCommentExists and attachInvoicePdf (both copies exist in PaymentSync, which is now the caller).
2) src/PaymentSync.php lines ~18-23: properties pendingBatchStates, pendingBillingMappings, pendingCommentEvents, pendingPaymentAttempts are by-reference arrays shared with the engine and flagged property.onlyWritten. Make each property read inside the class at its existing write sites without changing behavior (for example, guard with isset/array_key_exists before writing, or read with ??), keeping the reference semantics identical.
3) src/PaymentSync.php line ~134: if (($this->bookingRefQuarantined)($kintBookingId)) is flagged if.alwaysFalse because the same check runs at method start. Remove only that redundant duplicate block, keeping the initial guard intact; quote both guards in the report to justify equivalence.
Quote `php -l` for both files, `wc -l` for both, and `git diff --no-index --numstat SyncEngine.before.php src/SyncEngine.php` plus diff of PaymentSync without a saved baseline is not needed. List the 7 resolved findings. No tests, no KINT calls, no secrets. End with PASS or FAIL line.

## Allowed files
/tmp/opencode/kint-main-395/src/SyncEngine.php and src/PaymentSync.php.

## Contract
1) Quote the 7 PHPStan findings.
2) Apply minimal fixes preserving behavior.
3) Quote php -l, wc -l, numstat.
4) PASS/FAIL.

## Checks
All 7 findings addressed, php -l clean, limits kept (PaymentSync <=800 lines); PASS/FAIL.

## Prohibitions
No git mutations, no tests, no KINT calls, no secrets, no other files.

## Fail condition
Syntax error or unexplained behavior change.

## Roadmap
- [ ] Inspect 7 findings in both files
- [ ] Fix and quote verification evidence
