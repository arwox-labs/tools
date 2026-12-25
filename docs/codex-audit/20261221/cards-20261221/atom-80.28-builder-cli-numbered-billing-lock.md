# Atom 80.28: wrap CLI numbered billing pairs in withBillingLock
id: 80.28

## Goal
In /tmp/opencode/kint-b24-lego/bin/sync.php wrap each numbered mapping pair's process + flush inside withBillingLock inside the existing Closure::bind closure, reusing SyncEngine::withBillingLock, preserving failure counting and log messages.

## Allowed files
Only /tmp/opencode/kint-b24-lego/bin/sync.php.

## Contract
Inside the bound closure at ~line 439 (`function (string $step, array $mappings): int`), replace the foreach body and trailing `$failures += $this->flushBatches();` with this exact structure per row:
```php
$ref = (string)$row['kint_id'];
$dealId = (int)$row['b24_id'];
$failed = 0;
try {
    $this->withBillingLock($ref, $dealId, function () use ($step, $ref, $dealId, &$failed): void {
        try {
            if ($step === 'invoices') {
                $failed += $this->processInvoicesForBooking($ref, $dealId);
            } else {
                $failed += $this->processPaymentsForBooking($ref, $dealId);
            }
        } finally {
            $failed += $this->flushBatches();
        }
    });
} catch (\Throwable $e) {
    $failures++;
    $this->store->error("{$step}[booking={$row['kint_id']}] failed: " . $e->getMessage());
}
$failures += $failed;
```
Keep `return $failures;` at closure end. Remove the old end-of-loop flush so unconfirmed flush counts are added exactly once per pair. Do not touch anything outside this closure. Do not add new helper functions; reuse $this->withBillingLock via existing Closure::bind scope.

## Checks
1. `php -l bin/sync.php` exits 0.
2. `grep -n "withBillingLock\|flushBatches\|syncNumberedMappings" bin/sync.php` shows the lock wrapper and no end-of-loop flush inside the closure.
3. `git -C /tmp/opencode/kint-b24-lego diff --stat -- bin/sync.php` shows only this file and added lines <=80.

## Prohibitions
No other files, no new helpers, no tests created/modified/run, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
End-of-loop flush remains, failure counted twice, exception suppressed, other file touched, or missing verbatim output.

## Roadmap
- [ ] Wrap numbered pair processing and flush in withBillingLock
- [ ] Run php -l, grep and diff --stat evidence
