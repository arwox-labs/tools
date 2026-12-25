# Atom 80.416: transfer group 7 (companies) out of SyncEngine

## Goal
Builder: do NOT run git mutations; work in plain directory /tmp/opencode/kint-main-415 (export of GitHub main 346973a6119cdf5b2377db68dce33f000926ea6b; src/SyncEngine.php is 5308 lines, src/PaymentSync.php already exists). Read design /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.353-designer-s8g.md (group 7 -> src/CompanyProjection.php designed on f98196cc) and plan 04-designer-atom-80.207-designer-stage8-batches.md group 7. Rebase onto the current engine: create src/CompanyProjection.php and remove the moved methods from src/SyncEngine.php, preserving behavior exactly; keep current 5d, BookingStatusProjection, SearchDocSync and PaymentSync integrations intact. Keep any public/protected entry as delegate with original visibility/signature where the design or existing tests require it; keep private reflection-used delegates if tests call them (avoid adding @SuppressWarnings unless CI needs it; suppress PHPMD with quoted form and PHPStan issue only if required). Limits: destination <=800 lines, engine net deletion >0, only these 2 PHP files plus optional SyncEngine.before.php snapshot. Save `cp src/SyncEngine.php SyncEngine.before.php` before editing; report php -l both, wc -l both, `git diff --no-index --numstat SyncEngine.before.php src/SyncEngine.php`. No tests, no KINT calls, no secrets. End with PASS or FAIL line.

## Allowed files
/tmp/opencode/kint-main-415/src/SyncEngine.php, src/CompanyProjection.php, SyncEngine.before.php.

## Contract
1) Quote design and base anchors.
2) Implement transfer on current content.
3) Quote php -l, wc -l, numstat.
4) PASS/FAIL.

## Checks
php -l clean both, destination <=800 lines, engine net deletion, 2 PHP files only; PASS/FAIL.

## Prohibitions
No git mutations, no tests, no KINT calls, no secrets, no other source files.

## Fail condition
Syntax error, limit exceeded, third source file changed.

## Roadmap
- [ ] Read design 80.353 and current anchors
- [ ] Implement transfer and quote evidence
