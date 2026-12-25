# Atom 80.82: deliver amounts after ACK in syncInvoices (80.64-D)

## Goal
Implement card 4 (80.64-D) of /root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.64-analyst-stage4-queue.md in /tmp/opencode/kint-b24-lego/src/SyncEngine.php: in syncInvoices separate invoice flush from the follow-up processPaymentsForBooking call, honoring per-deal errors and continuing the loop.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
Read analyst card 4 and code at SyncEngine.php:1646-1650; apply minimal diff so invoice batch is flushed/confirmed before processPaymentsForBooking and payment flush is separate; keep error accounting per deal; no other behavior change.

## Checks
1. `php -l src/SyncEngine.php` exit 0.
2. `grep -n "processPaymentsForBooking\\|flushBatches" src/SyncEngine.php` quote syncInvoices lines showing order.
3. Diff vs pre-edit <=30 changed lines, only SyncEngine.php; report counts.

## Prohibitions
No tests created/modified/run, no other files, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Payment processing still inside same batch as invoice update, errors swallowed, >30 lines, or missing outputs.

## Roadmap
- [ ] Separate invoice flush and payment pass in syncInvoices
- [ ] Verify php -l, grep and diff count
