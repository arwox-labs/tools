Атом 80.61. Исправление 80.60 добавлено в `codex/80-payment-projection` через GitHub Contents API. [PR #626](https://github.com/arwoxbx24/kint-b24/pull/626) открыт, тело PR совпадает с исходным. Локальное рабочее дерево не изменялось. Доступа к КИНТ в рамках атома не было.

### `gh pr view` до PUT

```json
{"baseRefOid":"89b79d332e9a7808a0a9b7a9def1a794fec160a2","body":"Atom 80.47: processPaymentsForBooking uses queuePaymentProjection; invoiced total from confirmed snapshot (0.0 preserved), paid totals from current status; pending invoice attempt excludes status invoiced total; deal-level marker; 1 file; php -l clean.","headRefOid":"5c4dd1a88a00afd6fc739792855efc7476176c6e","number":626,"state":"OPEN"}
```

### GET blob SHA перед PUT

```text
ca2b579ee6740343419d2f8dba81eeb71ce0964e
```

### `gh pr view` после завершения CI

```json
{"baseRefOid":"89b79d332e9a7808a0a9b7a9def1a794fec160a2","body":"Atom 80.47: processPaymentsForBooking uses queuePaymentProjection; invoiced total from confirmed snapshot (0.0 preserved), paid totals from current status; pending invoice attempt excludes status invoiced total; deal-level marker; 1 file; php -l clean.","headRefOid":"5fa9efd80aa9117d481af63804bbfe6a12158d9e","number":626,"state":"OPEN","url":"https://github.com/arwoxbx24/kint-b24/pull/626"}
```

### `gh pr checks 626`

CI завершился успешно на SHA `5fa9efd80aa9117d481af63804bbfe6a12158d9e`.

```text
test	pass	25s	https://github.com/arwoxbx24/kint-b24/actions/runs/50776451913/job/156691688640	
```

### Compare и SHA-256

Сравнение `89b79d332e9a7808a0a9b7a9def1a794fec160a2...5fa9efd80aa9117d481af63804bbfe6a12158d9e` показало 1 файл и 62 изменённые строки при лимите 80.

```json
{"files":[{"additions":46,"changes":62,"deletions":16,"filename":"src/SyncEngine.php","status":"modified"}]}
```

SHA-256 файла на новом коммите и локального файла совпадают.

```text
dfab56a0a8956fcf93f8caa6353feb3413a9b8a7a49665885b6dcf56a3b61c25  -
dfab56a0a8956fcf93f8caa6353feb3413a9b8a7a49665885b6dcf56a3b61c25  /tmp/opencode/kint-b24-lego/src/SyncEngine.php
```

### `gh pr diff 626`

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index 2abf8c5..a6163e3 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -5578,7 +5578,8 @@ protected function processPaymentsForBooking(string $kintBookingId, int $dealId,
             throw new \RuntimeException('BLOCKED_PAYMENT_PAYLOAD');
         }
 
-        $sig = hash('sha256', serialize($status));
+        $snapshotRaw = (string)($this->store->getState('billing:invoice-rows:v1:' . $dealId . ':' . rawurlencode($kintBookingId)) ?? '');
+        $sig = hash('sha256', serialize([$status, $snapshotRaw]));
         $key = 'payments-cheap:' . $kintBookingId;
         if ($force) {
             $this->store->saveState($key, '');
@@ -5591,26 +5592,55 @@ protected function processPaymentsForBooking(string $kintBookingId, int $dealId,
         $pendingBefore = $this->pendingWrites;
         $acceptancesComplete = $this->applyAcceptances($kintBookingId, $dealId, $force);
 
+        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $force);
+        if ($acceptancesComplete) {
+            $this->rememberBillingSignature($key, $sig, $pendingBefore);
+        }
+        return $fields === [] ? 0 : 1;
+    }
+
+    /**
+     * Queue changed deal payment fields using confirmed invoice totals and current paid totals.
+     *
+     * @return array The mapped deal fields, including when the projection is unchanged.
+     */
+    private function queuePaymentProjection(string $kintBookingId, int $dealId, array $status, bool $force = false): array
+    {
+        $snapshot = json_decode(
+            $this->store->getState('billing:invoice-rows:v1:' . $dealId . ':' . rawurlencode($kintBookingId)) ?? '',
+            true,
+        );
+        $source = $status;
+        $snapshotRowsHash = '';
+        $invoiceAlias = 'invoices-' . $dealId;
+        if (isset($this->pendingWrites[$invoiceAlias]) || isset($this->pendingInvoiceAttempts[$invoiceAlias])) {
+            unset($source['Выставлено'], $source['ИтогоНачислено']);
+        } elseif (is_array($snapshot)
+            && (int)($snapshot['dealId'] ?? 0) === $dealId
+            && (string)($snapshot['ref'] ?? '') === $kintBookingId
+            && array_key_exists('invoicedTotal', $snapshot)
+            && is_numeric($snapshot['invoicedTotal'])
+        ) {
+            unset($source['ИтогоНачислено']);
+            $source['Выставлено'] = (float)$snapshot['invoicedTotal'];
+            $snapshotRowsHash = (string)($snapshot['rowsHash'] ?? '');
+        }
+
+        $fields = FieldMapper::paymentFields($source);
         $paymentId = (string)($status['Идентификатор'] ?? $kintBookingId . '_pay');
-        $stateKey = "payment:$paymentId";
+        $stateKey = 'payment-projection:' . $dealId;
+        $marker = hash('sha256', json_encode([$fields, $snapshotRowsHash], JSON_THROW_ON_ERROR));
         if ($force) {
             $this->store->saveState($stateKey, '');
         }
-        $fields = FieldMapper::paymentFields($status);
-        if ($fields !== []) {
-            $hash = hash('sha256', json_encode($fields, JSON_THROW_ON_ERROR));
-            if (!$this->lazy->unchangedSince($stateKey, $hash, '')) {
-                $alias = "payment-$paymentId";
-                $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
-                $this->pendingBillingMappings[$alias][$paymentId] = 'payment';
-                $this->pendingBatchStates[$alias][$stateKey] = $hash;
-                $this->store->info("payment[$paymentId] queued for deal[$dealId]");
-            }
-        }
-        if ($acceptancesComplete) {
-            $this->rememberBillingSignature($key, $sig, $pendingBefore);
+        if ($fields !== [] && !$this->lazy->unchangedSince($stateKey, $marker, '')) {
+            $alias = "payment-$paymentId";
+            $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
+            $this->pendingBillingMappings[$alias][$paymentId] = 'payment';
+            $this->pendingBatchStates[$alias][$stateKey] = $marker;
+            $this->store->info("payment[$paymentId] queued for deal[$dealId]");
         }
-        return $fields === [] ? 0 : 1;
+        return $fields;
     }
 
     private function unchangedBilling(string $key, ?string $signature, string $skipMessage): bool
```

### SHA `main`

```text
89b79d332e9a7808a0a9b7a9def1a794fec160a2
```

PASS
