# Atom 80.20: add per-pair withBillingLock to SyncEngine
id: 80.20

## Goal
Add private fields and `withBillingLock()` to /tmp/opencode/kint-b24-lego/src/SyncEngine.php implementing per-(ref,dealId) file flock with same-pair reentrancy and cleanup; no callers change yet.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
Add fields `private ?string $billingLockPath = null;` and `private mixed $billingLockHandle = null;`. Add method `private function withBillingLock(string $ref, int $dealId, callable $work): mixed`. Validate `trim($ref) === '' || $dealId <= 0` -> throw `\InvalidArgumentException` before lock. Compute base: if `$this->store->path === ':memory:'` use `sys_get_temp_dir() . '/kint-b24-billing-' . ($this->store->portalHash() ?? 'unbound')`, else `$this->store->path`; path = base . '.billing.' . hash('sha256', serialize([$ref, $dealId])) . '.lock'. If already holding handle: same path -> `return $work()`; different path -> throw `\RuntimeException('BILLING_LOCK_BUSY')` before fopen. Otherwise `fopen($path, 'c')` (false -> `BILLING_LOCK_IO`), `flock($handle, LOCK_EX | LOCK_NB, $wouldBlock)`; on failure close own handle and throw `BILLING_LOCK_BUSY` if `$wouldBlock` truthy else `BILLING_LOCK_IO`. On success store path+handle, then `try { return $work(); } finally { clear fields; flock LOCK_UN; fclose; }`. Keep file on disk.

## Checks
1. `php -l src/SyncEngine.php` exits 0.
2. `grep -n "function withBillingLock\|BILLING_LOCK_BUSY\|BILLING_LOCK_IO\|billingLockHandle" src/SyncEngine.php` shows method/fields.
3. `git -C /tmp/opencode/kint-b24-lego diff --stat -- src/SyncEngine.php` shows only this file and this atom adds <=80 lines.

## Prohibitions
No other files, no callers changed, no tests created/modified/run, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Callers or other files changed, lock released on nested same-pair, file deleted, fallback without lock, or missing verbatim evidence.

## Roadmap
- [ ] Add fields and withBillingLock implementation
- [ ] Run php -l, grep and diff --stat evidence
