**Что сделано.** Патч 5d реализован в [src/SyncEngine.php](/tmp/opencode/kint-fresh/src/SyncEngine.php). КИНТ не вызывался. За основу взяты проект 5d и замечания 80.271. Маршрут счетов сохранён в виде, проверенном в 80.271. [Проект 5d, строки 46–67](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.206-designer-5ad-interface.md:46) · [Ревью 80.271](/root/workspaces/tools/docs/codex-audit/20261221/10-reviewer-atom-80.271-reviewer-5d-abs.md)

Перед применением патча `HEAD` и локальная `origin/main` совпадали на `f98196cca4a76575bad0236c0f3a138a6c4e28c9`. Якоря базы `withKintStatusStage` — 3163, `applyStatusEnums` — 3358, `withInvoiceStage` — 5257.

```text
$ git status --porcelain=v1 --branch --untracked-files=all
## main...origin/main
```

**Что это значит.** В [строке 3233](/tmp/opencode/kint-fresh/src/SyncEngine.php:3233) проекция вызывается внутри существующего `try`. Если расчёт стадии выбрасывает исключение, `catch` устанавливает `bookingStatusProjectionFailed`, регистрирует `status_source_unavailable`, пишет предупреждение и возвращает исходные `$fields`. Чтение срока повтора теперь тоже находится внутри этого `try`. В [строках 3363–3366](/tmp/opencode/kint-fresh/src/SyncEngine.php:3363) `STAGE_ID` присваивается только при `$stage !== null` и при создании сделки или известном статусе брони.

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
php -l exit 0

$ git diff --numstat HEAD
37	42	src/SyncEngine.php
```

`git diff --check HEAD` завершился с кодом `0`. Изменено 79 строк в 1 файле при лимите 80.

**Полный `git diff`**

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index 97b60cc..bdf2483 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -3228,24 +3228,21 @@ class SyncEngine
                     'paid' => $paidTotal,
                 ];
             }
-            $stage = FieldMapper::stageForBooking($ticket ?? '', $invoiced, $paidTotal, $this->closeOnPaid());
+            $retry = json_decode($this->store->getState("booking-status-retry:$kintBookingId") ?? '', true);
+            $retryDeferred = ($retry['status'] ?? null) === $ticket && ($retry['retry_at'] ?? 0) > $this->guestDeferNow;
+            $fields = $this->withBookingStatusFields($fields, $ticket ?? '', $invoiced, $paidTotal, $creatingDeal, !$retryDeferred);
         } catch (\Throwable $e) {
             $this->bookingStatusProjectionFailed = true;
             $this->recordStatusRetry($kintBookingId, 'status_source_unavailable', $statuses[$kintBookingId] ?? null);
             $this->store->warn("booking[$kintBookingId] status stage skipped: " . $e->getMessage());
             return $fields;
         }
-        if ($stage !== null && ($creatingDeal || self::bookingStatusXmlId($ticket ?? '') !== 'UNKNOWN')) {
-            $fields['STAGE_ID'] = $stage;
-        }
-        $retry = json_decode($this->store->getState("booking-status-retry:$kintBookingId") ?? '', true);
-        if (($retry['status'] ?? null) === $ticket && ($retry['retry_at'] ?? 0) > $this->guestDeferNow) {
+        if ($retryDeferred) {
             $this->bookingStatusProjectionFailed = true;
             unset($this->bookingStatusCache[$kintBookingId]);
             return $fields;
         }
-        $fields = $this->applyStatusEnums($fields, (string)$ticket);
-        if (!isset($this->enumIds['UF_CRM_KINT_KINT_STATUS_ENUM'])) {
+        if (!isset($this->enumIds[FieldMapper::KINT_STATUS_ENUM_FIELD])) {
             $this->bookingStatusProjectionFailed = true;
             $this->recordStatusRetry($kintBookingId, 'status_dictionary_unavailable', (string)$ticket);
             unset($this->bookingStatusCache[$kintBookingId]);
@@ -3352,21 +3349,33 @@ class SyncEngine
     }
 
     /**
-     * Preserve the projected stage and apply the booking status enum.
-     * Never aborts the caller: an enum lookup failure only logs a warning.
+     * Project the booking stage and optionally its status enum.
+     * Omit the stage for unknown statuses on existing deals and preserve it on enum lookup failure.
      */
-    private function applyStatusEnums(array $fields, string $status): array
-    {
-        try {
-            $statusId = $this->statusEnumId('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
-            $statusFields = [];
-            if (array_key_exists('STAGE_ID', $fields)) {
-                $statusFields['STAGE_ID'] = $fields['STAGE_ID'];
+    private function withBookingStatusFields(
+        array $fields,
+        string $status,
+        float $invoiced,
+        ?float $paid,
+        bool $creatingDeal,
+        bool $includeBookingEnum
+    ): array {
+        if ($creatingDeal || self::bookingStatusXmlId($status) !== 'UNKNOWN') {
+            $stage = FieldMapper::stageForBooking($status, $invoiced, $paid, $this->closeOnPaid());
+            if ($stage !== null) {
+                $fields['STAGE_ID'] = $stage;
             }
+        } else {
+            unset($fields['STAGE_ID']);
+        }
+        if (!$includeBookingEnum) {
+            return $fields;
+        }
+        try {
+            $statusId = $this->statusEnumId(FieldMapper::KINT_STATUS_ENUM_FIELD, $status);
             if ($statusId !== null) {
-                $statusFields['UF_CRM_KINT_KINT_STATUS_ENUM'] = $statusId;
+                $fields[FieldMapper::KINT_STATUS_ENUM_FIELD] = $statusId;
             }
-            $fields = array_replace($fields, $statusFields);
         } catch (\Throwable $e) {
             $this->store->warn("booking status enums skipped: " . $e->getMessage());
         }
@@ -5257,30 +5266,16 @@ class SyncEngine
     private function withInvoiceStage(string $kintBookingId, array $fields, float $total, ?float $paid): array
     {
         $currentStage = $this->store->getState("deal-stage:$kintBookingId");
-        if (!in_array($currentStage, ['CANCELED', 'NO_PAYMENT', 'WON', 'LOSE'], true)) {
-            try {
-                $status = $this->fetchBookingStatus($kintBookingId);
-            } catch (\Throwable $e) {
-                $this->store->warn("invoices[booking=$kintBookingId] status unavailable: " . $e->getMessage());
-                $status = '';
-            }
-            $stage = FieldMapper::stageForBooking($status, $total, $paid, $this->closeOnPaid());
-            $bookingStatusId = $this->statusEnumId('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
-            $paymentStatusId = $this->statusEnumId(
-                'UF_CRM_KINT_PAYMENT_STATUS_ENUM',
-                FieldMapper::paymentStatus(['Выставлено' => $total, 'Оплачено' => $paid])
-            );
-            if ($bookingStatusId !== null) {
-                $fields['UF_CRM_KINT_KINT_STATUS_ENUM'] = $bookingStatusId;
-            }
-            if ($paymentStatusId !== null) {
-                $fields['UF_CRM_KINT_PAYMENT_STATUS_ENUM'] = $paymentStatusId;
-            }
-            if (self::bookingStatusXmlId($status) !== 'UNKNOWN') {
-                $fields['STAGE_ID'] = $stage;
-            }
+        if (in_array($currentStage, ['CANCELED', 'NO_PAYMENT', 'WON', 'LOSE'], true)) {
+            return $fields;
         }
-        return $fields;
+        try {
+            $status = $this->fetchBookingStatus($kintBookingId);
+        } catch (\Throwable $e) {
+            $this->store->warn("invoices[booking=$kintBookingId] status unavailable: " . $e->getMessage());
+            return $fields;
+        }
+        return $this->withBookingStatusFields($fields, $status, $total, $paid, creatingDeal: false, includeBookingEnum: true);
     }
 
     private function invoiceSignatureReady(
```

**Итог.** Обе правки реализованы, локальные проверки прошли. Актуальность базы на сервере осталась непроверенной: сетевой запрет исключал `git fetch origin main`.

FAIL
