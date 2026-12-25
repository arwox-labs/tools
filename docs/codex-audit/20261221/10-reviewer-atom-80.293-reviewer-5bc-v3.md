## Что сделано

Офлайн-ревью атома 80.293 одобряет PR #647 для 5b+5c. Блокирующих замечаний нет.

- Head `codex/80.5bc-status-owner3` — `a02b4bc16da49b9aeb950e40e5ba795b60d4a416`. Base `main` — `59ffea95d2862acd6883282dfefd8335878cec58`. Git blob `src/SyncEngine.php` — `74490f9de06144a3e5cacb26dbe63ccfbac3a42b` → `97b60ccb70daedf2abff63adab48a455fe30f01e`. SHA-256 файла по артефакту интегратора — `1aaaa749fd083874d705623876fb87d26afba7e3d3343139996e3bb9d172d32b`. [Артефакт 80.292](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.292-integrator-pr-5bc-v3.md:3)
- `test` завершился с `conclusion: success`. Цитата check-run содержит полный `head_sha`, совпадающий с head PR #647. [Артефакт 80.292](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.292-integrator-pr-5bc-v3.md:12)

```json
[
  {
    "conclusion": "success",
    "head_sha": "a02b4bc16da49b9aeb950e40e5ba795b60d4a416",
    "html_url": "https://github.com/arwoxbx24/kint-b24/actions/runs/50857801844/job/156971280218",
    "id": 156971280218,
    "name": "test",
    "status": "completed"
  }
]
```

## Что это значит

- **5a уже в базе.** Артефакт слияния указывает статус PR #646 `MERGED` и фиксирует «Новый SHA `main` — `59ffea95d2862acd6883282dfefd8335878cec58`». PR #646 прошёл CI на `522548c5c57b562109e39a81ac6efade31556e6b`. Его результирующий blob `74490f9de06144a3e5cacb26dbe63ccfbac3a42b` совпадает с исходным blob PR #647. SHA-256 файла в #646 — `0e1f59887523c358ce9ad655b99574a8d9c6c36a802c54bb2cefb3fe0ec31092`, SHA-256 вывода `gh pr diff 646` — `0ad48ecead7cbbf7281328ef29b9273d55266e23b8a3f604d6ea7d2ec20b21e3`. [Слияние 5a](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.340-integrator-merge-5a.md:1) · [Публикация 5a](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.338-integrator-pr-5a.md:3)
- **Запись enum оплаты обеспечена 5a.** В `queuePaymentProjection` вызов `self::paymentEnumLabel($source, $fields)` вычисляет статус, а `$send[$enumField] = $id;` передаёт `UF_CRM_KINT_PAYMENT_STATUS_ENUM` в `crm.deal.update` при наличии допустимого ID. Ветка `enumOnly: true` позволяет повторить запись при неизменной основной проекции. Подтверждённое состояние `"$sig:$id"` сохраняется после подтверждения попытки. Поэтому удаление записи из `applyStatusEnums` сохраняет доставку поля через платёжный маршрут. [DIFF 5A](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.327-designer-4h-ci-fix.md:224) · [Подтверждение попытки](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.327-designer-4h-ci-fix.md:177)
- **5b и 5c соответствуют спецификации.** В `src/SyncEngine.php:3247` вызов передаёт 2 аргумента, а сигнатура на строке 3358 убирает `$invoiced` и `$paid`. Метод сохраняет рассчитанную стадию и enum брони. Условие на строке 3248 проверяет только `UF_CRM_KINT_KINT_STATUS_ENUM` и сохраняет retry `status_dictionary_unavailable`. Сверены все 3 блока diff, включая количества строк в их заголовках. Изменён 1 файл, +4/−12, всего 16 строк при лимите 80. Лишних блоков нет. [Спецификация](/root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.190-analyst-5a-5d-spec.md:24) · [Артефакт сборщика](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.291-builder-5bc-v3.md:14)

## Полный diff PR #647

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index 74490f9..97b60cc 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -3244,8 +3244,8 @@ public function withKintStatusStage(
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
@@ -3352,10 +3352,10 @@ private function readBookingStatusRows(array $requested): array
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
@@ -3367,14 +3367,6 @@ private function applyStatusEnums(array $fields, string $status, float $invoiced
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

## Итог

Сверка выполнена по локальным артефактам. Данные CI и SHA-256 процитированы из записей интегратора.

PASS

REVIEW: sha=a02b4bc16da49b9aeb950e40e5ba795b60d4a416 verdict=PASS rc=0
