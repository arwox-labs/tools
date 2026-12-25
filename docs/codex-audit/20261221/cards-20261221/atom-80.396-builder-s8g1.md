# Atom 80.396: transfer group 1 (payments) out of SyncEngine

## Goal
Builder: do NOT run git mutations; work in plain directory /tmp/opencode/kint-main-395 (export of GitHub main 82ac3011d65819c962db0725138526e01bcf2d66; src/SyncEngine.php is 5973 lines). Read design drafts in /root/workspaces/tools/docs/codex-audit/20261221/: 09-stage8-group1-payment.diff (new src/PaymentSync.php, 711 lines, drafted on older base), 09-stage8-group1-engine.diff (engine integration draft), and plan 04-designer-atom-80.207-designer-stage8-batches.md group 1 (payments, accepts, comments -> src/PaymentSync.php). Rebase onto the current engine: create src/PaymentSync.php and remove the moved methods from src/SyncEngine.php, preserving behavior exactly; keep current 5d changes (withInvoiceStage/withKintStatusStage) and BookingStatusProjection/SearchDocSync integrations intact. If a engineered method is still called from remaining engine code, pass dependencies through the class as the draft does. Limits: destination <=800 lines, engine net deletion >0, only these 2 PHP files. Save `cp src/SyncEngine.php SyncEngine.before.php` before editing; report php -l both, wc -l both, `git diff --no-index --numstat SyncEngine.before.php src/SyncEngine.php`. No tests, no KINT calls, no secrets. End with PASS or FAIL line.

## Allowed files
/tmp/opencode/kint-main-395/src/SyncEngine.php, src/PaymentSync.php, SyncEngine.before.php.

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
- [ ] Read group 1 drafts and current anchors
- [ ] Implement transfer and quote evidence
