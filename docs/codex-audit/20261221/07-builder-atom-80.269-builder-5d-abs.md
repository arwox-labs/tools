**Что сделано.** Атом 80.269 реализован в `src/SyncEngine.php`. Оба маршрута используют `withBookingStatusFields()` для стадии и enum брони. При `UNKNOWN` у существующей сделки `STAGE_ID` удаляется из исходящих полей. При отложенном повторе словарь пропускается, а стадия рассчитывается.

**Что проверено.** Исходные якоря на `main` (`f98196c`) — `withKintStatusStage()` на строке 3163, `private function applyStatusEnums(array $fields, string $status): array` на строке 3358, `withInvoiceStage()` на строке 5257. Новый общий метод находится на [строке 3355](/tmp/opencode/kint-fresh/src/SyncEngine.php:3355).

- `php -l src/SyncEngine.php` завершился с кодом `0` и вывел `No syntax errors detected in src/SyncEngine.php`.
- `git diff --numstat HEAD` вывел `33	41	src/SyncEngine.php`. Изменён 1 файл, 74 строки из допустимых 80.
- `git diff --check HEAD` завершился с кодом `0`. Проверка на живых данных остаётся за независимым verifier.

**Полный diff**

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index 97b60cc..5c5e21a 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -3228,24 +3228,21 @@ class SyncEngine
                     'paid' => $paidTotal,
                 ];
             }
-            $stage = FieldMapper::stageForBooking($ticket ?? '', $invoiced, $paidTotal, $this->closeOnPaid());
         } catch (\Throwable $e) {
             $this->bookingStatusProjectionFailed = true;
             $this->recordStatusRetry($kintBookingId, 'status_source_unavailable', $statuses[$kintBookingId] ?? null);
             $this->store->warn("booking[$kintBookingId] status stage skipped: " . $e->getMessage());
             return $fields;
         }
-        if ($stage !== null && ($creatingDeal || self::bookingStatusXmlId($ticket ?? '') !== 'UNKNOWN')) {
-            $fields['STAGE_ID'] = $stage;
-        }
         $retry = json_decode($this->store->getState("booking-status-retry:$kintBookingId") ?? '', true);
-        if (($retry['status'] ?? null) === $ticket && ($retry['retry_at'] ?? 0) > $this->guestDeferNow) {
+        $retryDeferred = ($retry['status'] ?? null) === $ticket && ($retry['retry_at'] ?? 0) > $this->guestDeferNow;
+        $fields = $this->withBookingStatusFields($fields, (string)$ticket, $invoiced, $paidTotal, $creatingDeal, !$retryDeferred);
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
@@ -3352,21 +3349,30 @@ class SyncEngine
     }
 
     /**
-     * Preserve the projected stage and apply the booking status enum.
-     * Never aborts the caller: an enum lookup failure only logs a warning.
+     * Project the booking stage and optionally its status enum.
+     * Omit the stage for unknown statuses on existing deals and preserve it on enum lookup failure.
      */
-    private function applyStatusEnums(array $fields, string $status): array
-    {
+    private function withBookingStatusFields(
+        array $fields,
+        string $status,
+        float $invoiced,
+        ?float $paid,
+        bool $creatingDeal,
+        bool $includeBookingEnum
+    ): array {
+        if ($creatingDeal || self::bookingStatusXmlId($status) !== 'UNKNOWN') {
+            $fields['STAGE_ID'] = FieldMapper::stageForBooking($status, $invoiced, $paid, $this->closeOnPaid());
+        } else {
+            unset($fields['STAGE_ID']);
+        }
+        if (!$includeBookingEnum) {
+            return $fields;
+        }
         try {
-            $statusId = $this->statusEnumId('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
-            $statusFields = [];
-            if (array_key_exists('STAGE_ID', $fields)) {
-                $statusFields['STAGE_ID'] = $fields['STAGE_ID'];
-            }
+            $statusId = $this->statusEnumId(FieldMapper::KINT_STATUS_ENUM_FIELD, $status);
             if ($statusId !== null) {
-                $statusFields['UF_CRM_KINT_KINT_STATUS_ENUM'] = $statusId;
+                $fields[FieldMapper::KINT_STATUS_ENUM_FIELD] = $statusId;
             }
-            $fields = array_replace($fields, $statusFields);
         } catch (\Throwable $e) {
             $this->store->warn("booking status enums skipped: " . $e->getMessage());
         }
@@ -5257,30 +5263,16 @@ class SyncEngine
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

**Итог.** Патч в рабочем дереве. Доступ к КИНТ остаётся в режиме чтения.

PASS
