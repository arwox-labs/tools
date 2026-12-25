# Atom 80.212: apply atom 4o (repair accounting and final flush)

## Goal
Builder: in /tmp/opencode/kint-fresh/src/SyncEngine.php (current main after 80.89), apply atom 4o per analyst plan 06-analyst-atom-80.189-analyst-4o-spec.md: in refreshMappedInvoices callback stop adding processPaymentsForBooking mixed-purpose return to $failures (call it unconditionally in same condition, passing $repairPayments as force), and count final flush in finally: `$failures += $this->flushBatches();`. Keep lock/limit/rotation/single pass unchanged. No commit/push.

## Allowed files
Only /tmp/opencode/kint-fresh/src/SyncEngine.php; read-only artifact 80.189.

## Contract
1) Quote fresh anchors (refreshMappedInvoices callback around processPaymentsForBooking and finally flushBatches).
2) Apply minimal 6-line change (2 additions + 4 deletions) with exactly the behavior above; do not alter other paths.
3) `php -l src/SyncEngine.php` exit 0; `git diff --numstat HEAD -- src/SyncEngine.php` <=80 changed lines; quote full diff; only this file changed.
4) PASS/FAIL with counts.

## Checks
php -l; numstat; diff quoted; PASS/FAIL.

## Prohibitions
No other files, no tests, no GitHub, no services/DB, no secrets, no commit/push.

## Fail condition
Syntax error, >80 lines, unrelated change, missing outputs.

## Roadmap
- [ ] Quote refreshMappedInvoices anchors
- [ ] Apply 4o change and verify php -l/numstat/diff
