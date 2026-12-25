# Atom 80.412: fix @SuppressWarnings syntax in SyncEngine docblocks

## Goal
Builder: do NOT run git mutations; edit /tmp/opencode/kint-main-395/src/SyncEngine.php (PR #653 head 7ebbc0d8). CI run 50875105838 failed because PHPStan parses docblock tags: `PHPDoc tag @SuppressWarnings has invalid value ((PHPMD.UnusedPrivateMethod)): Unexpected token ".UnusedPrivateMethod)"`. Fix the two delegate docblocks on timelineCommentExists and attachInvoicePdf to the quoted form `@SuppressWarnings("PHPMD.UnusedPrivateMethod")` (PHPMD accepts the quoted annotation, PHPStan parses it as a string literal). Do not change method signatures, visibility, bodies or any other line. Quote php -l src/SyncEngine.php and both docblocks verbatim. End with PASS or FAIL line.

## Allowed files
/tmp/opencode/kint-main-395/src/SyncEngine.php (comments only).

## Contract
1) Quote the PHPStan syntax error.
2) Convert both annotations to quoted form.
3) Quote php -l and both docblocks.
4) PASS/FAIL.

## Checks
Quoted @SuppressWarnings syntax valid, signatures unchanged; PASS/FAIL.

## Prohibitions
No git mutations, no tests, no KINT calls, no secrets, no behavior edits.

## Fail condition
Syntax error or other lines changed.

## Roadmap
- [ ] Locate the two docblocks
- [ ] Fix syntax and quote evidence
