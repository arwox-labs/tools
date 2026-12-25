# Atom 80.23: use withBillingLock in syncInvoices
id: 80.23

## Goal
In /tmp/opencode/kint-b24-lego/src/SyncEngine.php change only syncInvoices() so each mapped row's processInvoicesForBooking and flushBatches run inside withBillingLock(), fixing PHPMD unused method and serializing invoice billing per (ref,deal).

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
Inside foreach over `$this->store->getMappedDeals()`, replace current try/catch/finally body with: pass `(string)$row['kint_id']` and `(int)$row['b24_id']` to `$this->withBillingLock(...)`; callback returns `processInvoicesForBooking(...)` and has `finally { $this->flushBatches(); }`; outer catch logs `"invoice[booking={...}] failed: " . $e->getMessage()` and increments `$failures` once. Add callback return via `(int)` if needed for types. Preserve start/done logs, loop order, failure counting and return value. Do not alter other methods.

## Checks
1. `php -l src/SyncEngine.php` exits 0.
2. `grep -n "withBillingLock\|function syncInvoices\|flushBatches" src/SyncEngine.php` shows syncInvoices calls withBillingLock and flushBatches inside callback.
3. `git -C /tmp/opencode/kint-b24-lego status --porcelain` lists only expected modified SyncEngine (plus prior tracked/untracked files already present), no other new file.

## Prohibitions
No other files, no other methods, no tests created/modified/run, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Other method/file changed, lock bypassed on exception, duplicate failure increment, or missing verbatim output.

## Roadmap
- [ ] Wrap syncInvoices iteration and flush in withBillingLock
- [ ] Run php -l, grep and status evidence
