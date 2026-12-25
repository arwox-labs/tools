# Atom 80.47: add queuePaymentProjection and use it in processPaymentsForBooking
id: 80.47

## Goal
In /tmp/opencode/kint-b24-lego/src/SyncEngine.php add private queuePaymentProjection() building one deal-level payment-* command from confirmed invoice snapshot and current payment status via FieldMapper::paymentFields(), and replace the inline block in processPaymentsForBooking() with its call (80.9 order 04).

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
1) New method `private function queuePaymentProjection(string $kintBookingId, int $dealId, array $status, bool $force = false): array` with English PHPDoc returning the built fields.
2) Source rules:
   - Read confirmed snapshot: `$this->store->getState('billing:invoice-rows:v1:' . $dealId . ':' . rawurlencode($kintBookingId))`; json_decode associative.
   - Valid snapshot requires array, `(int)($snapshot['dealId'] ?? 0) === $dealId`, `(string)($snapshot['ref'] ?? '') === $kintBookingId`, `array_key_exists('invoicedTotal', $snapshot)` and is_numeric. Then `$source = $status; unset($source['ИтогоНачислено']); $source['Выставлено'] = (float)$snapshot['invoicedTotal'];` (explicit 0 must be kept).
   - No valid snapshot and `isset($this->pendingInvoiceAttempts['invoices-' . $dealId])`: `$source = $status; unset($source['Выставлено'], $source['ИтогоНачислено']);` (do not trust status invoice total while invoice version awaits ACK).
   - No valid snapshot and no pending invoice attempt: `$source = $status` unchanged.
   - Never copy paid totals from snapshot; PAID_TOTAL/PAID_AMOUNT always from current status via FieldMapper::paymentFields($source) (it computes BALANCE only with both totals).
3) Queueing: `$fields = FieldMapper::paymentFields($source);` `$paymentId = (string)($status['Идентификатор'] ?? $kintBookingId . '_pay');` deal-level key `$stateKey = 'payment-projection:' . $dealId;` marker `$marker = hash('sha256', json_encode([$fields, $snapshotRowsHash], JSON_THROW_ON_ERROR));` where `$snapshotRowsHash = is_array($snapshot) && valid ? (string)($snapshot['rowsHash'] ?? '') : '';`. If `$force` save `$stateKey` as `''` first. If `$fields !== []` and `!$this->lazy->unchangedSince($stateKey, $marker, '')`: alias `payment-$paymentId`; set pendingWrites (crm.deal.update, id=$dealId, fields=$fields), pendingBillingMappings[$alias][$paymentId]='payment', pendingBatchStates[$alias][$stateKey]=$marker, info log same text as before. Return $fields.
4) Replace the inline block in processPaymentsForBooking from `$paymentId = ...` through the pending queue block with `$fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $force);` keeping `$acceptancesComplete`/signature/return logic unchanged (`return $fields === [] ? 0 : 1;`).

## Checks
1. `php -l src/SyncEngine.php` exits 0.
2. `grep -n "function queuePaymentProjection\|payment-projection:\|billing:invoice-rows:v1" src/SyncEngine.php` shows method, key and snapshot read.
3. Atom-local diff <=80 added+deleted lines; only SyncEngine.php changed; report counts.

## Prohibitions
No other files, no new helpers beyond this one, no test edits/creation/run, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Snapshot overrides paid totals, status total used under pending invoice attempt, 0.0 dropped, state key still per paymentId, >80 diff lines, or missing verbatim output.

## Roadmap
- [ ] Add queuePaymentProjection with snapshot/status priority and deal-level marker
- [ ] Replace processPaymentsForBooking inline block and verify php -l/grep/diff
