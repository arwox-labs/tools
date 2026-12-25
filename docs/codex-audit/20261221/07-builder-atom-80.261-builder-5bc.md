Атом 80.261 реализован в [src/SyncEngine.php](/tmp/opencode/kint-fresh/src/SyncEngine.php:3245). `applyStatusEnums` сохраняет стадию и применяет enum брони. Условие retry проверяет только словарь enum брони. Fallback `creatingDeal` сохранён. Для доставки остаётся зависимость 5a, указанная в спецификации.

**Строки до правки на `2a2c3d5`**

- `3236` — `if ($stage !== null && ($creatingDeal || self::bookingStatusXmlId($ticket ?? '') !== 'UNKNOWN')) {`
- `3245` — `$fields = $this->applyStatusEnums($fields, (string)$ticket, $invoiced ?? 0.0, $paidTotal ?? null);`
- `3246` — `if (!isset($this->enumIds['UF_CRM_KINT_KINT_STATUS_ENUM'], $this->enumIds['UF_CRM_KINT_PAYMENT_STATUS_ENUM'])) {`
- `3353` — `* List-type status fields from the values already read by withKintStatusStage().`
- `3356` — `private function applyStatusEnums(array $fields, string $status, float $invoiced, ?float $paid): array`
- `3369` — `$paymentId = $this->statusEnumId(`
- `3374` — `$fields['UF_CRM_KINT_PAYMENT_STATUS_ENUM'] = $paymentId;`

**Проверки**

- `php -l src/SyncEngine.php` завершился с кодом `0`. Вывод `No syntax errors detected in src/SyncEngine.php`.
- `git diff --numstat HEAD` вернул `4	12	src/SyncEngine.php`. Изменено 16 строк в 1 файле при лимите 80.
- `git diff --check HEAD` завершился с кодом `0`.

**Полный diff**

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index b51f618..77cf033 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -3242,8 +3242,8 @@ class SyncEngine
             unset($this->bookingStatusCache[$kintBookingId]);
             return $fields;
         }
-        $fields = $this->applyStatusEnums($fields, (string)$ticket, $invoiced ?? 0.0, $paidTotal ?? null);
-        if (!isset($this->enumIds['UF_CRM_KINT_KINT_STATUS_ENUM'], $this->enumIds['UF_CRM_KINT_PAYMENT_STATUS_ENUM'])) {
+        $fields = $this->applyStatusEnums($fields, (string)$ticket);
+        if (!isset($this->enumIds['UF_CRM_KINT_KINT_STATUS_ENUM'])) {
             $this->bookingStatusProjectionFailed = true;
             $this->recordStatusRetry($kintBookingId, 'status_dictionary_unavailable', (string)$ticket);
             unset($this->bookingStatusCache[$kintBookingId]);
@@ -3350,10 +3350,10 @@ class SyncEngine
     }
 
     /**
-     * List-type status fields from the values already read by withKintStatusStage().
+     * Preserve the stage and apply the booking status enum from withKintStatusStage().
      * Never aborts the caller: an enum lookup failure only logs a warning.
      */
-    private function applyStatusEnums(array $fields, string $status, float $invoiced, ?float $paid): array
+    private function applyStatusEnums(array $fields, string $status): array
     {
         try {
             $statusId = $this->statusEnumId('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
@@ -3365,14 +3365,6 @@ class SyncEngine
                 $statusFields['UF_CRM_KINT_KINT_STATUS_ENUM'] = $statusId;
             }
             $fields = array_replace($fields, $statusFields);
-
-            $paymentId = $this->statusEnumId(
-                'UF_CRM_KINT_PAYMENT_STATUS_ENUM',
-                FieldMapper::paymentStatus(['Выставлено' => $invoiced, 'Оплачено' => $paid])
-            );
-            if ($paymentId !== null) {
-                $fields['UF_CRM_KINT_PAYMENT_STATUS_ENUM'] = $paymentId;
-            }
         } catch (\Throwable $e) {
             $this->store->warn("booking status enums skipped: " . $e->getMessage());
         }
```

PASS
