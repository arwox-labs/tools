# Atom 80.81: confirm invoice flush before payment projection in syncBooking (80.64-C)

## Goal
Implement card 3 (80.64-C) of /root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.64-analyst-stage4-queue.md in /tmp/opencode/kint-b24-lego/src/SyncEngine.php: inside syncBooking and under billing lock, flush/complete invoice processing before calling processPaymentsForBooking so an unconfirmed invoice update and payment projection are not queued in the same batch.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
Read analyst card 3 and code at SyncEngine.php:1524/1530/6101; apply minimal diff ordering processInvoicesForBooking -> flushBatches (inside withBillingLock callback) -> processPaymentsForBooking -> flushBatches; preserve error handling and return semantics; no other behavior change.

## Checks
1. `php -l src/SyncEngine.php` exit 0.
2. `grep -n "processInvoicesForBooking\\|processPaymentsForBooking\\|flushBatches" src/SyncEngine.php` quote lines showing required order in syncBooking.
3. Diff vs pre-edit <=30 changed lines, only SyncEngine.php; report counts.

## Prohibitions
No tests created/modified/run, no other files, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Payment projection still shares batch with unconfirmed invoice update, lock callback broken, >30 lines, or missing outputs.

## Roadmap
- [ ] Order invoice flush before payment processing in syncBooking
- [ ] Verify php -l, grep and diff count
