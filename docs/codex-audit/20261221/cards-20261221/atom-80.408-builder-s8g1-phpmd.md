# Atom 80.408: silence PHPMD UnusedPrivateMethod on reflection delegates

## Goal
Builder: do NOT run git mutations; edit /tmp/opencode/kint-main-395 files (current PR #653 content, head 3c6b68cd). CI run 50874489753 failed with PHPMD `UnusedPrivateMethod` for SyncEngine::timelineCommentExists (line 4623) and SyncEngine::attachInvoicePdf (line 4678); they are intentionally kept for existing tests that call them via ReflectionMethod. Fix with the narrowest suppression that keeps private visibility and signatures: add a method docblock with `@SuppressWarnings(PHPMD.UnusedPrivateMethod)` (explaining existing tests reflect them) above each of the two methods, keeping any existing @phpstan-ignore line only if PHPStan still needs it. Do not change method bodies, visibility or signatures. Quote php -l src/SyncEngine.php, wc -l for both files, and the two method headers with comments. No tests, no KINT calls, no secrets. End with PASS or FAIL line.

## Allowed files
/tmp/opencode/kint-main-395/src/SyncEngine.php (comments only), optional PaymentSync if untouched.

## Contract
1) Quote the PHPMD finding.
2) Add docblock suppression on both delegates.
3) Quote php -l, wc -l, headers.
4) PASS/FAIL.

## Checks
Both methods carry the suppression, signatures unchanged, PaymentSync <=800 lines; PASS/FAIL.

## Prohibitions
No git mutations, no tests, no KINT calls, no secrets, no behavior edits.

## Fail condition
Syntax error or signature change.

## Roadmap
- [ ] Inspect delegate headers
- [ ] Add suppression docblocks and quote evidence
