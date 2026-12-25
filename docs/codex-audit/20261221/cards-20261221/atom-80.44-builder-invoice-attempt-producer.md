# Atom 80.44: build pending invoice attempt in processInvoicesForBooking
id: 80.44

## Goal
In /tmp/opencode/kint-b24-lego/src/SyncEngine.php populate pendingInvoiceAttempts[$alias] when processInvoicesForBooking queues invoices-{dealId}, only for complete candidates per 80.16/80.9, without changing sent fields or other behavior.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
1) After sorted $valid, compute `$invoicedTotal = FieldMapper::invoicedTotalFromRows($valid);` and keep `$total = $invoicedTotal ?? 0.0;` so fields remain identical.
2) Inside the `if ($changed) { $alias = "invoices-{$dealId}"; ... }` block, after `$this->pendingWrites[$alias]` is set, build candidate:
   - `$productRows = FieldMapper::invoiceProductRows($valid);` reuse its index-aligned PRODUCT_NAME and QUANTITY.
   - Iterate `$valid` in order: `$invoiceId = (string)$invoice['Идентификатор']`; `$amount = FieldMapper::invoiceAmount($invoice)`; reject candidate if `$amount === null || !is_finite((float)$amount)`, duplicate `$invoiceId`, or product row missing; else append `['invoiceId'=>$invoiceId,'productName'=>(string)($productRows[$i]['PRODUCT_NAME'] ?? ''),'amount'=>(float)$amount,'quantity'=>(int)($productRows[$i]['QUANTITY'] ?? 1)]`.
   - Candidate is complete only if every $valid row appended, rows non-empty, and `$invoicedTotal !== null`.
   - If complete set `$this->pendingInvoiceAttempts[$alias] = ['ref'=>$kintBookingId,'dealId'=>$dealId,'alias'=>$alias,'command'=>$this->pendingWrites[$alias],'rows'=>$rows,'primaryAmount'=>$rows[0]['amount'],'invoicedTotal'=>(float)$invoicedTotal,'rowsHash'=>hash('sha256', serialize($rows))];`.
   - If incomplete: do not set/keep a candidate for this alias; still queue the existing valid_fields command exactly as before (existing partial-invoice capability preserved).
3) Do not change field values, hashes, pending mappings, PDF/comments, counters or return paths. No new methods.

## Checks
1. `php -l src/SyncEngine.php` exits 0.
2. `grep -n "pendingInvoiceAttempts\|invoicedTotalFromRows\|rowsHash" src/SyncEngine.php` shows producer and existing confirmInvoiceRows references.
3. Diff of atom relative to pre-edit file <=80 added+deleted lines; only SyncEngine.php changed; report atom-local line counts.

## Prohibitions
No other files, no new helpers, no change to sent command fields or existing signatures, no tests created/modified/run, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Candidate stored for incomplete/duplicate/unknown amounts, command fields changed, existing confirm hooks broken, >80 diff lines, or missing verbatim output.

## Roadmap
- [ ] Build and register complete invoice attempt for queued alias
- [ ] Run php -l, grep and diff evidence
