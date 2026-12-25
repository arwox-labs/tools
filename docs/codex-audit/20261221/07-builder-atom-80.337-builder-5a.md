Атом 80.337 реализован. DIFF 5A применён к [src/SyncEngine.php](/tmp/opencode/kint-fresh/src/SyncEngine.php:5654) на `main` (`6128666`). KINT остаётся источником только для чтения.

**Якоря** совпали во всех 9 блоках патча. `git apply --check --verbose` до правки и `git apply --reverse --check --verbose` после неё завершились с кодом `0`. Исходные якоря включали:

```php
$this->store->saveState($key, '');
foreach (['Оплачено', 'ИтогоОплачено'] as $paidKey) {
$this->validatePaymentStatus($status);
$fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $snapshotRaw, $force);
private function queuePaymentProjection(
$this->store->saveState($stateKey, '');
if ($retry) {
if (!$this->finishPaymentAttempt($attempt, $alias, $command)) {
$this->store->info("payment[$paymentId] queued for deal[$dealId]");
```

`php -l src/SyncEngine.php` завершился с кодом `0`: `No syntax errors detected in src/SyncEngine.php`. `git diff --numstat HEAD` показал единственный файл и 75 изменённых строк при лимите 80:

```text
60	15	src/SyncEngine.php
```

**Diff**

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index fbadc5a..74490f9 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -5657,4 +5656,0 @@ class SyncEngine
-        $open = (string)$this->store->getState('payment-attempt:v1:' . $dealId . ':' . rawurlencode($kintBookingId)) !== '';
-        if (!$open && $this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {
-            return 0;
-        }
@@ -5665,0 +5662,4 @@ class SyncEngine
+        if ($this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] base unchanged (cheap)")) {
+            $queued = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $snapshotRaw, $sig, enumOnly: true);
+            return $queued === [] ? 0 : 1;
+        }
@@ -5671 +5671 @@ class SyncEngine
-        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $snapshotRaw, $force);
+        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $snapshotRaw, $sig, $force);
@@ -5681 +5681 @@ class SyncEngine
-     * @return array The mapped deal fields, including when the projection is unchanged.
+     * @return array Mapped fields for a full pass, queued fields for an enum retry.
@@ -5688 +5688,3 @@ class SyncEngine
-        bool $force = false
+        string $sig,
+        bool $force = false,
+        bool $enumOnly = false
@@ -5689,0 +5692,8 @@ class SyncEngine
+        $attemptKey = 'payment-attempt:v1:' . $dealId . ':' . rawurlencode($kintBookingId);
+        $pending = (string)$this->store->getState($attemptKey);
+        $open = $pending === '' ? [] : json_decode($pending, true, flags: JSON_THROW_ON_ERROR);
+        $enumKey = 'payment-enum:v1:' . $dealId . ':' . rawurlencode($kintBookingId);
+        $confirmed = (string)$this->store->getState($enumKey);
+        if ($enumOnly && !$open && preg_match("/^{$sig}:[1-9][0-9]*$/D", $confirmed) === 1) {
+            return [];
+        }
@@ -5717,3 +5727,24 @@ class SyncEngine
-        $attemptKey = 'payment-attempt:v1:' . $dealId . ':' . rawurlencode($kintBookingId);
-        $retry = (string)$this->store->getState($attemptKey) !== '';
-        if ($fields !== [] && ($retry || !$this->lazy->unchangedSince($stateKey, $marker, ''))) {
+        $states = [];
+        $send = [];
+        $retryBase = isset($open['states'][$stateKey]);
+        if ($retryBase && $fields === []) {
+            $this->store->saveState($stateKey, '');
+        }
+        if ($fields !== [] && ($retryBase || (!$enumOnly && !$this->lazy->unchangedSince($stateKey, $marker, '')))) {
+            $send = $fields;
+            $states[$stateKey] = $marker;
+        }
+        $enumField = FieldMapper::PAYMENT_STATUS_ENUM_FIELD;
+        $label = self::paymentEnumLabel($source, $fields);
+        if (isset($open['states'][$enumKey]) || ($force && $confirmed !== '')) {
+            $this->store->saveState($enumKey, 'unconfirmed');
+            $confirmed = 'unconfirmed';
+        }
+        if ($label !== null) {
+            $id = $this->statusEnumId($enumField, $label);
+            if ($id > 0 && ($force || $confirmed !== "$sig:$id")) {
+                $send[$enumField] = $id;
+                $states[$enumKey] = "$sig:$id";
+            }
+        }
+        if ($send !== []) {
@@ -5721 +5752 @@ class SyncEngine
-            $command = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
+            $command = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $send]];
@@ -5728 +5759 @@ class SyncEngine
-                'command' => $command, 'paymentId' => $paymentId, 'states' => [$stateKey => $marker],
+                'command' => $command, 'paymentId' => $paymentId, 'states' => $states,
@@ -5731 +5762 @@ class SyncEngine
-            if ($retry) {
+            if ($open || ($confirmed === 'unconfirmed' && isset($states[$enumKey]))) {
@@ -5759 +5790 @@ class SyncEngine
-                return $fields;
+                return $enumOnly ? [] : $fields;
@@ -5765 +5796,15 @@ class SyncEngine
-        return $fields;
+        return $enumOnly ? $send : $fields + $send;
+    }
+
+    /** Classify payment only with explicit status or sufficient booking totals. */
+    private static function paymentEnumLabel(array $source, array $fields): ?string
+    {
+        if (trim((string)($source['СтатусОплаты'] ?? '')) !== '') {
+            return FieldMapper::paymentStatus($source);
+        }
+        $invoice = $fields['UF_CRM_KINT_INVOICED_TOTAL'] ?? null;
+        $paid = $fields['UF_CRM_KINT_PAID_TOTAL'] ?? null;
+        if ($invoice === null || !is_finite($invoice) || $invoice < 0 || ($invoice > 0 && $paid === null)) {
+            return null;
+        }
+        return FieldMapper::paymentStatus(['Выставлено' => $invoice, 'Оплачено' => $paid]);
```

Проверка ограничивалась применимостью патча, синтаксисом и составом diff. Правка осталась в рабочем дереве.

PASS
