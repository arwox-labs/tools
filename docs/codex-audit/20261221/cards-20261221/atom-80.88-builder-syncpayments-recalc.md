# Atom 80.88: consume recalc marker under billing lock in syncPayments (80.64-G)

## Goal
Implement card 7 (80.64-G) of /root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.64-analyst-stage4-queue.md in /tmp/opencode/kint-b24-lego/src/SyncEngine.php: after processing the recalc marker from outbox, force the payment calculation inside the same billing lock; keep existing finally flush and per-deal error handling.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
Read analyst card 7 and code at SyncEngine.php:1727,1739,1743; apply minimal diff consuming the recalc marker and forcing payment recalculation within withBillingLock; preserve error handling and flush semantics; depends on atom 80.87.

## Checks
1. `php -l src/SyncEngine.php` exit 0.
2. `grep -n "recalc\\|withBillingLock\\|processPaymentsForBooking" src/SyncEngine.php` quote syncPayments lines.
3. Diff vs pre-edit <=80 changed lines, only SyncEngine.php; report counts or split point.

## Prohibitions
No tests created/modified/run, no other files, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Marker not consumed, lock bypassed, errors lost, >80 lines, or missing outputs.

## Roadmap
- [ ] Consume recalc marker and force payment recalculation under lock
- [ ] Verify php -l, grep and diff count
