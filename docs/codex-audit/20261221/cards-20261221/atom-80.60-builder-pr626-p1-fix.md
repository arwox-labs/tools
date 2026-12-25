# Atom 80.60: fix PR 626 P1 - pending invoice work and snapshot-aware cheap signature

## Goal
In /tmp/opencode/kint-b24-lego/src/SyncEngine.php fix reviewer 80.58 P1: (1) queuePaymentProjection must not send a stale snapshot INVOICED_TOTAL when an invoice update is pending in the same batch; (2) processPaymentsForBooking cheap signature must change when the confirmed invoice snapshot changes.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
1) In processPaymentsForBooking() replace the sig line
   `$sig = hash('sha256', serialize($status));`
   with:
   `$snapshotRaw = (string)($this->store->getState('billing:invoice-rows:v1:' . $dealId . ':' . rawurlencode($kintBookingId)) ?? '');`
   `$sig = hash('sha256', serialize([$status, $snapshotRaw]));`
   Keep everything else in that method byte-identical.
2) In queuePaymentProjection() after `$source = $status; $snapshotRowsHash = '';` prepend the pending-invoice branch before the confirmed snapshot check:
   `$invoiceAlias = 'invoices-' . $dealId;`
   `if (isset($this->pendingWrites[$invoiceAlias]) || isset($this->pendingInvoiceAttempts[$invoiceAlias])) { unset($source['Выставлено'], $source['ИтогоНачислено']); } elseif (is_array($snapshot) ...`
   The existing snapshot condition becomes the `elseif` branch unchanged (same validation, 0.0 preserved); delete the old `elseif (isset($this->pendingInvoiceAttempts['invoices-' . $dealId]))` branch since it is covered. Keep FieldMapper::paymentFields($source), stateKey, marker, force and queue block unchanged.
3) No other edits; sent fields for confirmed-snapshot and no-pending cases must stay identical.

## Checks
1. `php -l src/SyncEngine.php` exits 0.
2. `grep -n "snapshotRaw\\|invoiceAlias\\|elseif (is_array(\\$snapshot)" src/SyncEngine.php` shows the new lines and single snapshot branch.
3. Atom diff relative to pre-edit clone is <=40 changed lines; report added/deleted counts; only SyncEngine.php changed.

## Prohibitions
No other files/methods, no new helpers, no tests created/modified/run, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Stale snapshot still used when invoice update pending, signed status only, 0.0 dropped, >40 atom lines, or missing verbatim output.

## Roadmap
- [ ] Add snapshotRaw to sig and pending-invoice branch precedence
- [ ] Verify php -l, grep and atom diff counts
