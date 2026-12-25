# Atom 80.83: limit and single repair in refreshMappedInvoices (80.64-E)

## Goal
Implement card 5 (80.64-E) of /root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.64-analyst-stage4-queue.md in /tmp/opencode/kint-b24-lego/src/SyncEngine.php: confirm invoice batch before payment projection; if repairPayments already ran the full payment pass do not call it again; do not add projection delivery error to processPaymentsForBooking error count.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
Read analyst card 5 and code at SyncEngine.php:1664,1709-1716; apply minimal diff keeping min(50, $limit) limit, single payment call per deal branch, and error semantics unchanged otherwise.

## Checks
1. `php -l src/SyncEngine.php` exit 0.
2. `grep -n "min(50\\|processPaymentsForBooking\\|repairPayments" src/SyncEngine.php` quote refreshMappedInvoices lines.
3. Diff vs pre-edit <=35 changed lines, only SyncEngine.php; report counts.

## Prohibitions
No tests created/modified/run, no other files, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Double payment pass in one branch, limit changed, error counting conflated, >35 lines, or missing outputs.

## Roadmap
- [ ] Apply single-repair and flush-before-projection order
- [ ] Verify php -l, grep and diff count
