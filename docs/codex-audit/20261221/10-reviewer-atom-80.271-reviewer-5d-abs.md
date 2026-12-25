## Атом 80.271 · офлайн-ревью PR №648

**Нужны правки.** В `src/SyncEngine.php:3364` новая проекция присваивает `STAGE_ID` результат `FieldMapper::stageForBooking()` напрямую. Контракт метода возвращает `?string`, а прежний путь брони присваивал стадию только при `$stage !== null`. Для ветки создания сделки это меняет обработку `null`: вместо сохранения входных полей проекция может перезаписать стадию значением `null`. Артефакты подтверждают удаление защиты, а достижимость `null` для конкретного входа остаётся непроверенной. Контракт 5d требует сохранить fallback при создании. [Diff PR](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.270-integrator-pr-5d-abs.md:25), [сигнатура mapper](/root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.190-analyst-5a-5d-spec.md:15), [контракт 5d](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.206-designer-5ad-interface.md:67)

- **5d.1.** `withBookingStatusFields()` имеет согласованную сигнатуру и владеет проекцией стадии и enum брони. Для `UNKNOWN` на существующей сделке `unset($fields['STAGE_ID'])` исключает даже входное значение. `includeBookingEnum=false` возвращает поля до lookup. При `true` используется только `FieldMapper::KINT_STATUS_ENUM_FIELD`; отсутствующий ID или исключение lookup сохраняет рассчитанные поля. Защита от `null` стадии описана выше. [Diff владельца](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.270-integrator-pr-5d-abs.md:61)
- **5d.2.** `withKintStatusStage()` передаёт `!$retryDeferred`, поэтому при отложенном повторе проекция стадии выполняется без lookup. Обработка сбоя чтения источника и `status_dictionary_unavailable` сохранена. Сам расчёт стадии перенесён за пределы прежнего `catch (\Throwable)`. Если расчёт выбросит исключение, прежние предупреждение и регистрация повтора для этого исключения больше не сработают. [Diff маршрута брони](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.270-integrator-pr-5d-abs.md:21)
- **5d.3.** Invoice-маршрут сохраняет сигнатуру и проверяет `CANCELED`, `NO_PAYMENT`, `WON`, `LOSE` до чтения статуса. При исключении возвращает входные поля после предупреждения. При успехе передаёт `$total` и `$paid` без преобразования, с `creatingDeal: false, includeBookingEnum: true`. Поиск и запись payment enum удалены. Вызов `$this->withInvoiceStage($kintBookingId, $fields, $total, $paid)` указан в проектном артефакте и находится вне всех изменений PR. [Diff маршрута счетов](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.270-integrator-pr-5d-abs.md:92), [внешний вызов](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.206-designer-5ad-interface.md:67)
- **Размер и состав.** По полному diff пересчитаны 3 hunks, 33 добавления и 41 удаление, всего 74 строки в 1 файле при лимите 80. Все 3 hunks относятся к 5d.1–5d.3. Builder и PR содержат одинаковые изменения. Различается текст после `@@` в заголовках hunks. [Diff PR](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.270-integrator-pr-5d-abs.md:16), [diff builder](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.269-builder-5d-abs.md:11)

### Привязка к SHA

- PR №648, ветка `codex/80.5d-status-owner`, head `0a265e416f1fbbcd37ee1f19cb904ba6ebf9ae7c`. База `main` — `f98196cca4a76575bad0236c0f3a138a6c4e28c9`. [Снимок интегратора](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.270-integrator-pr-5d-abs.md:1)
- Git blob до и после — `97b60ccb70daedf2abff63adab48a455fe30f01e` → `5c5e21aecd9c6393be168b4bd6c2ce2eee9f4646`. В снимке указан совпавший SHA-256 локального и опубликованного файла `a3bd74bc965610989f233f5adc596294f7942f0d1e95aa3a21a7b950c249a0ae`. [Зафиксированные хеши](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.270-integrator-pr-5d-abs.md:6)
- `gh pr checks 648 --watch --interval 10` завершился с кодом `0`. В сохранённом JSON `head_sha` совпадает с head PR посимвольно, `conclusion` равен `success`. [Снимок CI](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.270-integrator-pr-5d-abs.md:7)

```json
[{"conclusion":"success","head_sha":"0a265e416f1fbbcd37ee1f19cb904ba6ebf9ae7c","html_url":"https://github.com/arwoxbx24/kint-b24/actions/runs/50859837145/job/156978426911","id":156978426911,"name":"test","status":"completed"}]
```

### Полный diff PR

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

FAIL

REVIEW: sha=0a265e416f1fbbcd37ee1f19cb904ba6ebf9ae7c verdict=FAIL rc=1 reason=nullable_stage_guard_removed
