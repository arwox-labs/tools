# Atom 80.27: wrap syncBooking billing stages under withBillingLock
id: 80.27

## Goal
In /tmp/opencode/kint-b24-lego/src/SyncEngine.php wrap only the positive-dealId billing stages in syncBooking() (pushStep invoices+payments and their common flush) inside withBillingLock($kintId, $dealId, ...), preserving behavior and dry-run.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
At current lines ~1522-1531: if ($dealId !== null && $dealId > 0), run a closure through `$this->withBillingLock($kintId, $dealId, function () use ($kintId, $dealId, $number, &$invoiceCount, &$pdfCount, &$paymentCount): void { ... })` containing both pushStep calls unchanged and: `$unconfirmed = $this->flushBatches(); if ($unconfirmed > 0) { throw new \RuntimeException("booking[$kintId] has $unconfirmed unconfirmed batched writes"); }`. When dealId is null/<=0, keep a single `$unconfirmed = $this->flushBatches();` check with the same exception (outside any billing lock). Dry-run return at ~1502 unchanged and before lock. Outer acquireBookingLock and finally release unchanged. No other methods or text changed.

## Checks
1. `php -l src/SyncEngine.php` exits 0.
2. `grep -n "withBillingLock\|function syncBooking\|unconfirmed batched writes" src/SyncEngine.php` shows syncBooking's lock wrapper and both flush paths.
3. `git -C /tmp/opencode/kint-b24-lego diff --stat -- src/SyncEngine.php` confirms only this file changed by this atom and the atom adds <=80 lines.

## Prohibitions
No other files, no dry-run behavior change, no tests created/modified/run, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Dry-run enters lock, lock missing for deal branch, flush moved outside lock, loss of $paymentCount value or unconfirmed exception, other method/file changed, or missing verbatim output.

## Roadmap
- [ ] Wrap deal billing stages and common flush in withBillingLock
- [ ] Run php -l, grep and diff --stat evidence
