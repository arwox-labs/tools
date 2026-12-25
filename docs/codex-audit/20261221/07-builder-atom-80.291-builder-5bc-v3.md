Атом 80.291 реализован на `main` поверх 5a (`59ffea9`). `applyStatusEnums` сохраняет рассчитанную стадию и записывает enum брони. Повторная попытка зависит только от словаря брони. Fallback `creatingDeal` сохранён. Доступ к КИНТ не изменился.

**Опорные строки до правки** в [SyncEngine.php](/tmp/opencode/kint-fresh/src/SyncEngine.php:3238)

```php
3238  if ($stage !== null && ($creatingDeal || self::bookingStatusXmlId($ticket ?? '') !== 'UNKNOWN')) {
3247  $fields = $this->applyStatusEnums($fields, (string)$ticket, $invoiced ?? 0.0, $paidTotal ?? null);
3248  if (!isset($this->enumIds['UF_CRM_KINT_KINT_STATUS_ENUM'], $this->enumIds['UF_CRM_KINT_PAYMENT_STATUS_ENUM'])) {
3358  private function applyStatusEnums(array $fields, string $status, float $invoiced, ?float $paid): array
3371  $paymentId = $this->statusEnumId(
3376  $fields['UF_CRM_KINT_PAYMENT_STATUS_ENUM'] = $paymentId;
```

**Проверки**

- `php -l src/SyncEngine.php` завершился с кодом `0` и вывел `No syntax errors detected in src/SyncEngine.php`.
- `git diff --numstat HEAD` показал `4	12	src/SyncEngine.php`. Изменён 1 файл, 16 строк из допустимых 80.
- `git diff --check HEAD` завершился с кодом `0`.

**Полный diff**

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index 74490f9..97b60cc 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -3244,8 +3244,8 @@ class SyncEngine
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
@@ -3352,10 +3352,10 @@ class SyncEngine
     }
 
     /**
-     * List-type status fields from the values already read by withKintStatusStage().
+     * Preserve the projected stage and apply the booking status enum.
      * Never aborts the caller: an enum lookup failure only logs a warning.
      */
-    private function applyStatusEnums(array $fields, string $status, float $invoiced, ?float $paid): array
+    private function applyStatusEnums(array $fields, string $status): array
     {
         try {
             $statusId = $this->statusEnumId('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
@@ -3367,14 +3367,6 @@ class SyncEngine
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
