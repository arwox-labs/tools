# Atom 80.172: apply accepted atoms 80.87 + 80.88 (recalc marker) on fresh main

## Goal
Builder: on /tmp/opencode/kint-fresh/src/SyncEngine.php at main 0f3885f020fb3ebec1b1aae3ed74f2b20907219c apply accepted atoms 80.87 (write `billing:recalc:v1:<dealId>:<rawurlencode(ref)>` = 'pending' in drainOutbox after successful mapped deal update before ackOutbox) and 80.88 (syncPayments reads marker, passes forceRecalc to processPaymentsForBooking inside withBillingLock, clears marker only after confirmed flush). Use accepted implementation in /tmp/opencode/kint-b24-lego/src/SyncEngine.php and artifacts 07-builder-atom-80.87-builder-outbox-recalc.md and 07-builder-atom-80.88-builder-syncpayments-recalc.md; adapt anchors to fresh main. No commit/push.

## Allowed files
Only /tmp/opencode/kint-fresh/src/SyncEngine.php; read-only refs: clone src/SyncEngine.php, artifacts 80.87/80.88, analyst 80.170 artifact (current main anchors: processPaymentsForBooking :5570, syncPayments :1731-1757, outbox ack :1442-1457).

## Contract
1) Quote clone hunks for both atoms and fresh anchors (around drainOutbox ack and syncPayments loop).
2) Apply minimal hunks matching clone behavior exactly, preserving batch1 changes present in fresh main.
3) `php -l src/SyncEngine.php` exit 0; `git diff --numstat HEAD -- src/SyncEngine.php` <=80 changed lines (expect ~53); quote full diff; only this file changed.
4) PASS/FAIL with counts.

## Checks
php -l; numstat; diff; PASS/FAIL.

## Prohibitions
No other files, no tests, no GitHub, no services/DB, no secrets, no commit/push.

## Fail condition
Syntax error, >80 lines, behavior mismatch with 80.87/80.88 artifacts, missing outputs.

## Roadmap
- [ ] Quote clone hunks and fresh anchors
- [ ] Apply minimal hunks and verify php -l/numstat/diff
