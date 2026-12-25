# Atom 80.33: wrap refreshMappedInvoices row work in withBillingLock
id: 80.33

## Goal
In /tmp/opencode/kint-b24-lego/src/SyncEngine.php wrap each refreshMappedInvoices() row's crm.deal.get through touchMappedDeal processing and flushBatches inside withBillingLock($kintId, $dealId, ...), keeping original body lines byte-identical to stay within the 80 changed-line gate.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
Current loop body is lines ~1666-1709: `try { $deal = null; ... touchMappedDeal($kintId); } catch (\Throwable $e) { $failures++; $this->store->warn("map refresh booking[{$row['kint_id']}] failed: " . $e->getMessage()); } finally { $this->flushBatches(); }`.
Change ONLY the outer try/finally boundaries:
- Immediately after the outer `try {` (line 1666) insert:
  `$this->withBillingLock($kintId, $dealId, function () use ($kintId, $dealId, $emptyBillingValues, &$failures): void {` followed by `try {`.
- Keep lines from `$deal = null;` through `$this->store->touchMappedDeal($kintId);` byte-identical (do not re-indent).
- After `$this->store->touchMappedDeal($kintId);` insert closure of inner try: `} finally { $this->flushBatches(); } });` (formatted as normal lines).
- Delete the old `finally { $this->flushBatches(); }` block from the outer try/catch so the catch remains unchanged.
Net effect: lock acquisition before crm.deal.get; flush inside lock before release even on exception; lock acquisition failure is caught by the unchanged outer catch, increments failures, logs warn, and does NOT call touchMappedDeal. Do not alter any other method or line.

## Checks
1. `php -l src/SyncEngine.php` exits 0.
2. `grep -n "function refreshMappedInvoices\|withBillingLock\|touchMappedDeal\|flushBatches" src/SyncEngine.php` shows lock in refreshMappedInvoices, flush inside callback, touchMappedDeal inside lock.
3. `git -C /tmp/opencode/kint-b24-lego diff --stat -- src/SyncEngine.php` and diff excerpt show only this block changed; report the added/deleted line counts of this atom (must be <=80 total).

## Prohibitions
No other files, no re-indentation of body, no new helper functions, no tests created/modified/run, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Lock around only part of the row, flush outside lock, touchMappedDeal runs on lock failure, body lines reindented, diff >80 lines, other method changed, or missing verbatim output.

## Roadmap
- [ ] Insert withBillingLock wrapper and move flush inside callback
- [ ] Run php -l, grep and diff evidence
