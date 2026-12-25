# Atom 80.26: use withBillingLock in syncPayments
id: 80.26

## Goal
In /tmp/opencode/kint-b24-lego/src/SyncEngine.php change only syncPayments() so each mapped row's processPaymentsForBooking and flushBatches run inside withBillingLock(); preserve ignored return value and error accounting.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
Inside syncPayments foreach replace body with: capture `$ref=(string)$row['kint_id']`, `$dealId=(int)$row['b24_id']`; call `$this->withBillingLock($ref, $dealId, function () use ($ref, $dealId): void { try { $this->processPaymentsForBooking($ref, $dealId); } finally { $this->flushBatches(); } });`; outer catch increments `$failures` once and logs the existing payment error message. Do not add processPaymentsForBooking return value to failures. Preserve start/done logs, order and return.

## Checks
1. `php -l src/SyncEngine.php` exits 0.
2. `grep -n "withBillingLock\|function syncPayments\|flushBatches" src/SyncEngine.php` shows syncPayments wrapped and flush inside callback.
3. `git -C /tmp/opencode/kint-b24-lego status --porcelain` shows no new changed file beyond existing working set; only SyncEngine touched by this atom.

## Prohibitions
No other files, no other methods, no tests created/modified/run, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Return value counted in failures, flush outside lock, other method/file changed, or missing verbatim output.

## Roadmap
- [ ] Wrap syncPayments iteration and flush in withBillingLock
- [ ] Run php -l, grep and status evidence
