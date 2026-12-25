Атом 80.305 реализован. DIFF 4H применён без отклонений к [src/SyncEngine.php](/tmp/opencode/kint-fresh/src/SyncEngine.php). Это единственный изменённый файл. Патч не добавляет запись в KINT.

Перед правкой `git apply --check` подтвердил все 6 блоков. Якоря приведены в строках контекста diff ниже.

```text
No syntax errors detected in src/SyncEngine.php
php -l rc=0
35	10	src/SyncEngine.php
git apply --reverse --check rc=0
```

`git diff --numstat HEAD` показал 45 изменённых строк при лимите 80.

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index b51f618..0391ab9 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -65,6 +65,8 @@ class SyncEngine
     private array $pendingBillingMappings = [];
     /** @var array<string, array> */
     private array $pendingInvoiceAttempts = [];
+    /** @var array<string, array> Payment attempts attached to queued commands. */
+    private array $pendingPaymentAttempts = [];
     /** @var array<string, array{signature: string, aliases: list<string>}> */
     private array $pendingBillingSignatures = [];
     private ?string $billingLockPath = null;
@@ -5655,12 +5657,17 @@ class SyncEngine
         if ($this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {
             return 0;
         }
+        foreach (['Оплачено', 'ИтогоОплачено'] as $paidKey) {
+            if (!is_numeric($status[$paidKey] ?? null) || !is_finite((float)$status[$paidKey])) {
+                unset($status[$paidKey]);
+            }
+        }
         $this->validatePaymentStatus($status);
 
         $pendingBefore = $this->pendingWrites;
         $acceptancesComplete = $this->applyAcceptances($kintBookingId, $dealId, $force);
 
-        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $force);
+        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $snapshotRaw, $force);
         if ($acceptancesComplete) {
             $this->rememberBillingSignature($key, $sig, $pendingBefore);
         }
@@ -5672,12 +5679,14 @@ class SyncEngine
      *
      * @return array The mapped deal fields, including when the projection is unchanged.
      */
-    private function queuePaymentProjection(string $kintBookingId, int $dealId, array $status, bool $force = false): array
-    {
-        $snapshot = json_decode(
-            $this->store->getState('billing:invoice-rows:v1:' . $dealId . ':' . rawurlencode($kintBookingId)) ?? '',
-            true,
-        );
+    private function queuePaymentProjection(
+        string $kintBookingId,
+        int $dealId,
+        array $status,
+        string $snapshotRaw,
+        bool $force = false
+    ): array {
+        $snapshot = json_decode($snapshotRaw, true);
         $source = $status;
         $snapshotRowsHash = '';
         $invoiceAlias = 'invoices-' . $dealId;
@@ -5687,11 +5696,14 @@ class SyncEngine
             && (int)($snapshot['dealId'] ?? 0) === $dealId
             && (string)($snapshot['ref'] ?? '') === $kintBookingId
             && array_key_exists('invoicedTotal', $snapshot)
-            && is_numeric($snapshot['invoicedTotal'])
+            && (string)($snapshot['rowsHash'] ?? '') !== ''
+            && is_numeric($snapshot['invoicedTotal']) && is_finite((float)$snapshot['invoicedTotal'])
         ) {
             unset($source['ИтогоНачислено']);
             $source['Выставлено'] = (float)$snapshot['invoicedTotal'];
             $snapshotRowsHash = (string)($snapshot['rowsHash'] ?? '');
+        } elseif ($snapshotRaw !== '') {
+            unset($source['Выставлено'], $source['ИтогоНачислено']);
         }
 
         $fields = FieldMapper::paymentFields($source);
@@ -5703,9 +5715,22 @@ class SyncEngine
         }
         if ($fields !== [] && !$this->lazy->unchangedSince($stateKey, $marker, '')) {
             $alias = "payment-$paymentId";
-            $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
+            $command = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
+            if ($this->mappedDealId($kintBookingId) !== $dealId || isset($this->pendingWrites[$alias])) {
+                throw new \RuntimeException('BLOCKED_PAYMENT_MAPPING_OR_ALIAS');
+            }
+            $attempt = [
+                'id' => bin2hex(random_bytes(16)), 'ref' => $kintBookingId, 'dealId' => $dealId,
+                'invoiceVersion' => hash('sha256', $snapshotRaw), 'alias' => $alias,
+                'command' => $command, 'paymentId' => $paymentId, 'states' => [$stateKey => $marker],
+            ];
+            $attemptKey = 'payment-attempt:v1:' . $dealId . ':' . rawurlencode($kintBookingId);
+            $wire = json_encode($attempt, JSON_THROW_ON_ERROR | JSON_PRESERVE_ZERO_FRACTION);
+            $this->store->saveState($attemptKey, $wire);
+            $this->pendingPaymentAttempts[$alias] = $attempt;
+            $this->pendingWrites[$alias] = $command;
             $this->pendingBillingMappings[$alias][$paymentId] = 'payment';
-            $this->pendingBatchStates[$alias][$stateKey] = $marker;
+            $this->pendingBatchStates[$alias] = $attempt['states'];
             $this->store->info("payment[$paymentId] queued for deal[$dealId]");
         }
         return $fields;
```

PASS
