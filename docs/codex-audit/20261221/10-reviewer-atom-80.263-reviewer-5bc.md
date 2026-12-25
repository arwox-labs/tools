## Атом 80.263 · Офлайн-ревью 5b+5c

Снимок [PR #639](https://github.com/arwoxbx24/kint-b24/pull/639) одобрен. Блокирующих замечаний к diff нет.

- **PR и хеши.** Base `main` — `2a2c3d584e3792c9d5dd44d78abb568f971f1544`. Head — `768645f1d880aa63650cfb14ed82427a6c34cac1`. Git blob IDs в diff — `b51f618..77cf033`. Интегратор зафиксировал совпадение SHA-256 локального и опубликованного `src/SyncEngine.php` — `4fb4c6e8e9ee3cb5f8f610e94f88045d3ee1d86edddfa7d1a0c5d7ba06533b22`. [Артефакт интегратора](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.262-integrator-pr-5bc.md:3)
- **CI.** Check-run `test`, ID `156910116457`, зафиксирован со `status="completed"`, `conclusion="success"` и `head_sha="768645f1d880aa63650cfb14ed82427a6c34cac1"`. `head_sha` совпадает с PR head. [Снимок check-run](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.262-integrator-pr-5bc.md:11)
- **5b.** Вызов в `withKintStatusStage()` и сигнатура `applyStatusEnums()` согласованы и используют 2 аргумента. Параметры `$invoiced` и `$paid`, вычисление payment enum и запись `UF_CRM_KINT_PAYMENT_STATUS_ENUM` удалены из метода. Сохранены получение enum брони и применение `$statusFields`. [Diff PR](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.262-integrator-pr-5bc.md:32)
- **5c.** Retry проверяет только `isset($this->enumIds['UF_CRM_KINT_KINT_STATUS_ENUM'])`. В ветке сбоя сохранены флаг, запись `status_dictionary_unavailable` и сброс кеша брони. Условие fallback с `$creatingDeal` приведено у билдера на строке `3236` базового файла, за пределами 1-го изменённого блока, который начинается на `3242`. [Базовый фрагмент билдера](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.261-builder-5bc.md:3), [diff PR](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.262-integrator-pr-5bc.md:32)
- **Объём и границы.** В полном diff 1 файл, 3 блока, `+4/−12`, всего 16 изменённых строк при лимите 80. Изменённые строки совпали с diff билдера. Дополнительных блоков и изменений 5a или 5d нет. Для доставки сохраняется зависимость от 5a, зафиксированная в спецификации. [Diff билдера](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.261-builder-5bc.md:16), [спецификация](/root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.190-analyst-5a-5d-spec.md:23)

### Полный diff PR #639

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index b51f618..77cf033 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -3242,8 +3242,8 @@ public function withKintStatusStage(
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
@@ -3350,10 +3350,10 @@ private function readBookingStatusRows(array $requested): array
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
@@ -3365,14 +3365,6 @@ private function applyStatusEnums(array $fields, string $status, float $invoiced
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

REVIEW: sha=768645f1d880aa63650cfb14ed82427a6c34cac1 verdict=PASS rc=0
