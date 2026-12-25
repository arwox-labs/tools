# Atom 80.39: add confirmInvoiceRows and its flushBatches call site
id: 80.39

## Goal
In /tmp/opencode/kint-b24-lego/src/SyncEngine.php add pendingInvoiceAttempts storage, private confirmInvoiceRows() per 80.16/80.9, and a guarded call in flushBatches() success branch before confirmed/mapping/state persistence; no attempt producer yet.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
1) Add private property `private array $pendingInvoiceAttempts = [];` next to pendingBillingMappings/pendingBatchStates.
2) Add private method `confirmInvoiceRows(array $attempt, string $alias, array $sentCommand, array $attemptResults): bool` with English PHPDoc. Return false unless ALL hold:
   - `$dealId = (int)($attempt['dealId'] ?? 0) > 0`, `($attempt['alias'] ?? null) === $alias`, `$alias === 'invoices-' . $dealId`;
   - `$sentCommand === ($attempt['command'] ?? null)`, `($sentCommand['method'] ?? null) === 'crm.deal.update'`, and `($sentCommand['params']['id'] ?? null) === $dealId` strictly;
   - `$fields = $sentCommand['params']['fields'] ?? []`; first row `$attempt['rows'][0]` is array; `(string)($fields['UF_CRM_KINT_INVOICE_ID'] ?? '') === (string)$row['invoiceId']`; `UF_CRM_KINT_INVOICE_AMOUNT` exists and `(float)` equals `(float)$attempt['primaryAmount']` strictly; `UF_CRM_KINT_INVOICED_TOTAL` exists and `(float)` equals `(float)$attempt['invoicedTotal']` strictly;
   - `($attemptResults[$alias] ?? null) === true` (strict).
   On success save exactly one state: key `'billing:invoice-rows:v1:' . $dealId . ':' . rawurlencode((string)$attempt['ref'])`; value `json_encode(['ref'=>(string)$attempt['ref'],'dealId'=>$dealId,'rowsHash'=>(string)$attempt['rowsHash'],'rows'=>$attempt['rows'],'primaryAmount'=>(float)$attempt['primaryAmount'],'invoicedTotal'=>(float)$attempt['invoicedTotal']], JSON_THROW_ON_ERROR | JSON_PRESERVE_ZERO_FRACTION)` via `$this->store->saveState(...)`; return true only after saveState returns. Let JSON/Store exceptions propagate.
3) In `flushBatches()` inside `if ($this->batchAliasSucceeded($method, $alias, $results)) {` BEFORE `$confirmed[$alias] = true;`, insert:
```php
$invoiceAttempt = $this->pendingInvoiceAttempts[$alias] ?? null;
unset($this->pendingInvoiceAttempts[$alias]);
if (is_array($invoiceAttempt)
    && !$this->confirmInvoiceRows($invoiceAttempt, (string)$alias, $command, $results)
) {
    $unconfirmed++;
    continue;
}
```
No other behavior changes; without an attempt in the map the flow is byte-equivalent to current behavior.

## Checks
1. `php -l src/SyncEngine.php` exits 0.
2. `grep -n "pendingInvoiceAttempts\|function confirmInvoiceRows\|billing:invoice-rows:v1" src/SyncEngine.php` shows property, method and key.
3. Diff of atom relative to pre-edit file <=80 added+deleted lines; only SyncEngine.php changed.

## Prohibitions
No other files, no attempt producer in processInvoicesForBooking yet, no new helpers, no tests created/modified/run, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Alias/method/id/field checks non-strict or missing, saveState called more than once or before ACK checks, attempt absent path changed, >80 diff lines, or missing verbatim output.

## Roadmap
- [ ] Add property, confirmInvoiceRows and guarded flushBatches hook
- [ ] Run php -l, grep and diff evidence
