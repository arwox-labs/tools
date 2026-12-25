# Atom 80.388: transfer group 3 (status projection) out of SyncEngine without git

## Goal
Builder: do NOT run git mutations (sandbox blocks .git writes). In /tmp/opencode/kint-fresh src/SyncEngine.php already equals GitHub main 925c7768 content (sha256 afe04cf92a3cf37947ec8e2d838e9ce3089430f6548f7f330a183d7c6364fb3e, 6496 lines); confirm it with sha256sum first. Read design /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.349-designer-s8g3.md (group 3 transfer to src/BookingStatusProjection.php designed on 59ffea95). Rebase that design onto the current engine: create src/BookingStatusProjection.php and remove the moved methods from src/SyncEngine.php, preserving behavior exactly; keep 5d changes in withKintStatusStage/withInvoiceStage functional. Limits: destination <=800 lines, engine net deletion >0, only these 2 PHP files. Report `php -l` for both, `wc -l` for both, `git diff --numstat -- src` (read-only), and full unified diff of both files via `git diff -- src` plus `diff -u /dev/null src/BookingStatusProjection.php`. No tests, no KINT calls, no secrets. End with PASS or FAIL line.

## Allowed files
/tmp/opencode/kint-fresh/src/SyncEngine.php and src/BookingStatusProjection.php only.

## Contract
1) Quote sha256 and line count of base engine.
2) Implement transfer per 80.349 on current content.
3) Quote php -l, wc -l, numstat, full diff.
4) PASS/FAIL.

## Checks
php -l clean both, destination <=800 lines, engine net deletion, 2 files only; PASS/FAIL.

## Prohibitions
No git mutations, no tests, no KINT calls, no secrets, no other files.

## Fail condition
Base hash mismatch, syntax error, limit exceeded, third file changed.

## Roadmap
- [ ] Confirm engine base hash and design anchors
- [ ] Apply group 3 transfer and quote evidence
