# Atom 80.152: apply 80.81 syncBooking flush order to fresh base

## Goal
Builder: apply accepted atom 80.81 (flush invoices and check unconfirmed writes before payment processing in syncBooking; artifact 07-builder-atom-80.81-builder-syncbooking-flush.md, clone change +9/-1) to /tmp/opencode/kint-fresh/src/SyncEngine.php at main 20daafaa. Adapt anchors to the fresh file; behavior identical to 80.81. No commit/push.

## Allowed files
Only /tmp/opencode/kint-fresh/src/SyncEngine.php. Read artifact 07-builder-atom-80.81-builder-syncbooking-flush.md and fresh SyncEngine.php.

## Contract
1) Quote the fresh anchor region and the 80.81 change from artifact/clone.
2) Insert the flush/check before payment processing exactly as 80.81 describes using fresh context (2 flush calls and failure accounting preserved).
3) `php -l src/SyncEngine.php` exit 0; `git diff --numstat HEAD -- src/SyncEngine.php` <=80 changed lines; quote diff hunks. No other files changed.
4) Report PASS/FAIL and exact added/deleted counts.

## Checks
Quote php -l; quote numstat; quote diff; PASS/FAIL.

## Prohibitions
No other files, no tests, no commit/push, no services/DB/network, no secrets.

## Fail condition
Syntax error, >80 lines, unrelated change, or missing outputs.

## Roadmap
- [ ] Inspect fresh anchors and 80.81 artifact
- [ ] Apply minimal diff, verify php -l and numstat
