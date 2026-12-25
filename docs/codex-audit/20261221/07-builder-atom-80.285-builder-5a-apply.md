FAIL

**Что сделано.** Сверены все 8 якорей на `main` (`2a2c3d5`) и в рабочем файле. `git apply --check --verbose -` завершился с кодом `0`. Оба блока применимы со смещением `−8` строк.

**Что это значит.** Патч 5a.1–5a.3 добавляет отдельное подтверждение доставки enum статуса оплаты, повторную отправку только этого поля при совпавшей базовой подписи и привязку маркеров к команде `crm.deal.update`. Патч добавляет `62` строки и удаляет `14`. [Проект патча](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.284-designer-5a-patch.md)

**Итог.** Заблокировано. В `src/SyncEngine.php` уже были изменения выше обоих блоков патча. Фактический `git diff --numstat HEAD` показал `4	12	src/SyncEngine.php`. Применение точного патча дало бы `66` добавлений и `26` удалений, всего `92` строки при лимите `80`. Итоговый diff также содержал бы исходные правки. Записей в рабочее дерево не было. `php -l src/SyncEngine.php` завершился с кодом `0` и вывел `No syntax errors detected in src/SyncEngine.php`.

Якоря, номера строк в `HEAD` → рабочем файле.

| Строки | Точная цитата |
|---|---|
| `2940 → 2940` | `private function statusEnumId(string $field, string $value): ?int` |
| `5650 → 5642` | `$sig = hash('sha256', serialize([$status, $snapshotRaw]));` |
| `5655 → 5647` | `if ($this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {` |
| `5661 → 5653` | `$acceptancesComplete = $this->applyAcceptances($kintBookingId, $dealId, $force);` |
| `5663 → 5655` | `$fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $force);` |
| `5697 → 5689` | `$fields = FieldMapper::paymentFields($source);` |
| `5700 → 5692` | `$marker = hash('sha256', json_encode([$fields, $snapshotRowsHash], JSON_THROW_ON_ERROR));` |
| `5708 → 5700` | `$this->pendingBatchStates[$alias][$stateKey] = $marker;` |

Полный фактический `git diff HEAD`.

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
             $this->bookingStatusCache[$kintBookingId]);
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
