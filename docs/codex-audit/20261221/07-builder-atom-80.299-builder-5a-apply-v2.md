## Что сделано

Применил патч 5a.1–5a.3 к [src/SyncEngine.php](/tmp/opencode/kint-fresh/src/SyncEngine.php:5652) на `main` (`2a2c3d5`). Рабочий файл побайтово совпал с результатом применения патча дизайнера к `HEAD`.

## Что это значит

До правки команда вернула пустой stdout.

```console
$ git -C /tmp/opencode/kint-fresh diff --numstat HEAD
```

Якоря в `HEAD` до правки.

```php
2940:    private function statusEnumId(string $field, string $value): ?int
5650:        $sig = hash('sha256', serialize([$status, $snapshotRaw]));
5655:        if ($this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {
5661:        $acceptancesComplete = $this->applyAcceptances($kintBookingId, $dealId, $force);
5663:        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $force);
5697:        $fields = FieldMapper::paymentFields($source);
5700:        $marker = hash('sha256', json_encode([$fields, $snapshotRowsHash], JSON_THROW_ON_ERROR));
5708:            $this->pendingBatchStates[$alias][$stateKey] = $marker;
```

После правки `php -l src/SyncEngine.php` завершился с кодом `0`. Фактический numstat — `76` изменённых строк при лимите `80`.

```console
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
$ git -C /tmp/opencode/kint-fresh diff --numstat HEAD
62	14	src/SyncEngine.php
```

Полный diff.

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index b51f618..cc48a0f 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -5652,32 +5652,58 @@ class SyncEngine
         if ($force) {
             $this->store->saveState($key, '');
         }
-        if ($this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {
-            return 0;
+        if ($this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] base unchanged (cheap)")) {
+            $queued = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $sig, enumOnly: true);
+            return $queued === [] ? 0 : 1;
         }
         $this->validatePaymentStatus($status);
 
         $pendingBefore = $this->pendingWrites;
         $acceptancesComplete = $this->applyAcceptances($kintBookingId, $dealId, $force);
 
-        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $force);
+        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $sig, $force);
         if ($acceptancesComplete) {
             $this->rememberBillingSignature($key, $sig, $pendingBefore);
         }
         return $fields === [] ? 0 : 1;
     }
 
+    /** Classify only an explicit status or a booking invoice total with sufficient paid evidence. */
+    private static function paymentEnumLabel(array $source, array $fields): ?string
+    {
+        if (trim((string)($source['СтатусОплаты'] ?? '')) !== '') {
+            return FieldMapper::paymentStatus($source);
+        }
+        $invoiced = $fields['UF_CRM_KINT_INVOICED_TOTAL'] ?? null;
+        $paid = $fields['UF_CRM_KINT_PAID_TOTAL'] ?? null;
+        if ($invoiced === null || !is_finite($invoiced) || $invoiced < 0
+            || ($invoiced > 0 && ($paid === null || !is_finite($paid)))) {
+            return null;
+        }
+        return FieldMapper::paymentStatus(['Выставлено' => $invoiced, 'Оплачено' => $paid]);
+    }
+
     /**
      * Queue changed deal payment fields using confirmed invoice totals and current paid totals.
      *
-     * @return array The mapped deal fields, including when the projection is unchanged.
+     * @return array Mapped fields on a full pass, queued fields on an enum-only retry.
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
+        string $sig,
+        bool $force = false,
+        bool $enumOnly = false
+    ): array {
+        $suffix = $dealId . ':' . rawurlencode($kintBookingId);
+        $enumKey = 'payment-enum:v1:' . $suffix;
+        $confirmed = $this->store->getState($enumKey) ?? '';
+        if ($enumOnly && preg_match("/^{$sig}:[1-9][0-9]*$/D", $confirmed) === 1) {
+            return [];
+        }
+        $snapshotRaw = $this->store->getState('billing:invoice-rows:v1:' . $suffix) ?? '';
+        $snapshot = json_decode($snapshotRaw, true);
         $source = $status;
         $snapshotRowsHash = '';
         $invoiceAlias = 'invoices-' . $dealId;
@@ -5701,14 +5727,36 @@ class SyncEngine
         if ($force) {
             $this->store->saveState($stateKey, '');
         }
-        if ($fields !== [] && !$this->lazy->unchangedSince($stateKey, $marker, '')) {
+        $send = [];
+        $states = [];
+        if (!$enumOnly && $fields !== [] && !$this->lazy->unchangedSince($stateKey, $marker, '')) {
+            $send = $fields;
+            $states[$stateKey] = $marker;
+        }
+        $enumFields = $fields;
+        if ($snapshotRaw !== '' && $snapshotRowsHash === '') {
+            unset($enumFields['UF_CRM_KINT_INVOICED_TOTAL']);
+        }
+        $label = self::paymentEnumLabel($source, $enumFields);
+        $enumField = FieldMapper::PAYMENT_STATUS_ENUM_FIELD;
+        if ($label !== null && $sig === hash('sha256', serialize([$status, $snapshotRaw]))) {
+            $id = $this->statusEnumId($enumField, $label);
+            if ($id > 0 && ($force || $confirmed !== "$sig:$id")) {
+                $send[$enumField] = $id;
+                $states[$enumKey] = "$sig:$id";
+            }
+        }
+        if ($confirmed !== '' && ($force || isset($states[$enumKey]))) {
+            $this->store->saveState($enumKey, '');
+        }
+        if ($send !== []) {
             $alias = "payment-$paymentId";
-            $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
+            $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $send]];
             $this->pendingBillingMappings[$alias][$paymentId] = 'payment';
-            $this->pendingBatchStates[$alias][$stateKey] = $marker;
+            $this->pendingBatchStates[$alias] = $states;
             $this->store->info("payment[$paymentId] queued for deal[$dealId]");
         }
-        return $fields;
+        return $enumOnly ? $send : $fields + $send;
     }
 
     private function unchangedBilling(string $key, ?string $signature, string $skipMessage): bool
```

## Итог

Атом 80.299 реализован в рабочем дереве. Изменён 1 разрешённый файл. Сквозная гарантия доставки после перезапуска остаётся за атомами 4h–4i, как указано в [артефакте дизайнера](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.284-designer-5a-patch.md).

PASS
