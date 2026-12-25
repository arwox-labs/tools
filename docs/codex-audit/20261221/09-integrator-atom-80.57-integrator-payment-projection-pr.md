## Атом 80.57

Открыт PR из `codex/80-payment-projection` в `main`. CI прошёл на SHA `5c4dd1a88a00afd6fc739792855efc7476176c6e`. PR остаётся открытым для офлайн-ревью по §83. [PR #626](https://github.com/arwoxbx24/kint-b24/pull/626)

## Снимок для ревью

`gh pr view 626 --json number,state,headRefOid,baseRefOid,url,body`

```json
{"baseRefOid":"89b79d332e9a7808a0a9b7a9def1a794fec160a2","body":"Atom 80.47: processPaymentsForBooking uses queuePaymentProjection; invoiced total from confirmed snapshot (0.0 preserved), paid totals from current status; pending invoice attempt excludes status invoiced total; deal-level marker; 1 file; php -l clean.","headRefOid":"5c4dd1a88a00afd6fc739792855efc7476176c6e","number":626,"state":"OPEN","url":"https://github.com/arwoxbx24/kint-b24/pull/626"}
```

GitHub Compare подтвердил 1 файл и 58 изменённых строк при лимите 80.

```json
{"files":[{"additions":43,"changes":58,"deletions":15,"filename":"src/SyncEngine.php","status":"modified"}]}
```

`gh pr checks 626`

```text
test	pass	28s	https://github.com/arwoxbx24/kint-b24/actions/runs/50775489710/job/156688469707	
```

GitHub Actions подтвердил SHA запуска.

```json
{"conclusion":"success","event":"pull_request","head_sha":"5c4dd1a88a00afd6fc739792855efc7476176c6e","id":50775489710,"status":"completed"}
```

SHA-256 файла на SHA PR и локального файла совпадают.

```text
f06951e9e3ab86cc92d931e5cf6cfc87b79588efcc731f2064444935ee358f05  -
f06951e9e3ab86cc92d931e5cf6cfc87b79588efcc731f2064444935ee358f05  /tmp/opencode/kint-b24-lego/src/SyncEngine.php
```

Полный вывод `gh pr diff 626` совпал с GitHub Compare по указанным SHA базы и головы.

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index 2abf8c5..ca2b579 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -5591,26 +5591,54 @@ protected function processPaymentsForBooking(string $kintBookingId, int $dealId,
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
+        if (is_array($snapshot)
+            && (int)($snapshot['dealId'] ?? 0) === $dealId
+            && (string)($snapshot['ref'] ?? '') === $kintBookingId
+            && array_key_exists('invoicedTotal', $snapshot)
+            && is_numeric($snapshot['invoicedTotal'])
+        ) {
+            unset($source['ИтогоНачислено']);
+            $source['Выставлено'] = (float)$snapshot['invoicedTotal'];
+            $snapshotRowsHash = (string)($snapshot['rowsHash'] ?? '');
+        } elseif (isset($this->pendingInvoiceAttempts['invoices-' . $dealId])) {
+            unset($source['Выставлено'], $source['ИтогоНачислено']);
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

`gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha`

```text
89b79d332e9a7808a0a9b7a9def1a794fec160a2
```

PASS
