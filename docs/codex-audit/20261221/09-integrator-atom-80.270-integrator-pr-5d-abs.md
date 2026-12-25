Атом 80.270 опубликован через GitHub API. [PR №648](https://github.com/arwoxbx24/kint-b24/pull/648) открыт.

- Ветка `codex/80.5d-status-owner`, head `0a265e416f1fbbcd37ee1f19cb904ba6ebf9ae7c`.
- База `main` — `f98196cca4a76575bad0236c0f3a138a6c4e28c9`, совпала с локальным `HEAD` перед публикацией.
- `src/SyncEngine.php` — 1 файл, 33 добавления и 41 удаление, всего 74 строки из 80 допустимых.
- Git blob до и после — `97b60ccb70daedf2abff63adab48a455fe30f01e` → `5c5e21aecd9c6393be168b4bd6c2ce2eee9f4646`. SHA-256 локального и опубликованного файла совпал — `a3bd74bc965610989f233f5adc596294f7942f0d1e95aa3a21a7b950c249a0ae`.
- `gh pr checks 648 --watch --interval 10` завершился с кодом `0`. Проверка `test` прошла за 29 с. `head_sha` совпал с SHA PR. [Результат CI](https://github.com/arwoxbx24/kint-b24/actions/runs/50859837145/job/156978426911)

```json
[{"conclusion":"success","head_sha":"0a265e416f1fbbcd37ee1f19cb904ba6ebf9ae7c","html_url":"https://github.com/arwoxbx24/kint-b24/actions/runs/50859837145/job/156978426911","id":156978426911,"name":"test","status":"completed"}]
```

<details>
<summary>Вывод gh pr diff 648</summary>

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index 97b60cc..5c5e21a 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -3228,24 +3228,21 @@ public function withKintStatusStage(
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
@@ -3352,21 +3349,30 @@ private function readBookingStatusRows(array $requested): array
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
@@ -5257,30 +5263,16 @@ private function syncBookingProductRows(string $kintBookingId, ?int $dealId, ?ar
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

</details>

PASS
