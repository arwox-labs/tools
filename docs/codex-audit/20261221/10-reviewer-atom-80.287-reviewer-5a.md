## Что сделано

Проведено офлайн-ревью 5a для [PR #640](https://github.com/arwoxbx24/kint-b24/pull/640). Нужны правки. CI прошёл на проверяемом SHA, оба блока diff совпадают с проектом 80.284. Блокер — восстановление статуса оплаты после неоднозначной записи в CRM.

- Ветка `codex/80.5a-payment-enum`, целевая ветка `main`.
- PR head `fb8c1dfa7f42da8947818b43cd562f6041f6587a`, base `2a2c3d584e3792c9d5dd44d78abb568f971f1544`.
- Git blob `src/SyncEngine.php` на базе `b51f618775b1a2779f200e5cb5cce77326168992`, на head `cc48a0ff0f1012af0175d4a74a9ace65311e05cb`.
- Интегратор зафиксировал совпадение SHA-256 локального файла и файла на PR head: `4abc3976f6ee4e6dce5f3f3f44e60d6b0f9891a481467556a08785d53c1265fc`. [Интеграция 80.286](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.286-integrator-pr-5a.md:1) · [Проект 80.284](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.284-designer-5a-patch.md:5)

Дословный check-run. `head_sha` совпадает с PR head, `conclusion` — `success`. [Интеграция 80.286](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.286-integrator-pr-5a.md:11)

```json
[{"conclusion":"success","head_sha":"fb8c1dfa7f42da8947818b43cd562f6041f6587a","html_url":"https://github.com/arwoxbx24/kint-b24/actions/runs/50842939928/job/156919619645","id":156919619645,"name":"test","status":"completed"}]
```

## Что это значит

- **Блокер — 4h/4i, `src/SyncEngine.php:5700–5704` и `:5742–5756`.** `enumOnly` завершает проход по совпадению локального `sig:id`. Код сохраняет маркер под batch alias, но не сохраняет идентификатор открытой платёжной попытки до отправки и не сверяет поле CRM после потери результата. В последовательности `A→B→A` поздно выполненная команда `B` может оставить в CRM статус `B` при сохранённом подтверждении `A`. Следующий проход с входом `A` тогда пропустит сверку. Проект 80.284 прямо фиксирует, что проверка точной команды на этой базе обслуживает `invoices-{dealId}`, а для платежей строгий `true` сам по себе не устанавливает актуальность версии после перезапуска. [Проект 80.284](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.284-designer-5a-patch.md:145) · [Контракт 80.206](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.206-designer-5ad-interface.md:25) · [Анализ 80.190](/root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.190-analyst-5a-5d-spec.md:24)
- **Штатная ветка 5a сверена.** `paymentEnumLabel()` отдаёт приоритет явному `СтатусОплаты`. Расчёт по суммам требует конечную неотрицательную сумму счёта и конечную сумму оплаты для положительного счёта. `processPaymentsForBooking()` вызывает `enumOnly` до `applyAcceptances()`, а полный проход передаёт `$sig` и `$force`. В режиме `enumOnly` в очередь может попасть только enum с положительным ID. Ключ `payment-enum:v1:{dealId}:{rawurlencode(ref)}` получает `sig:id` через `pendingBatchStates` после успешного результата команды. Объявление `FieldMapper::PAYMENT_STATUS_ENUM_FIELD` в разрешённых артефактах не показано. [Интеграция 80.286](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.286-integrator-pr-5a.md:25) · [Проект 80.284](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.284-designer-5a-patch.md:140)
- **Размер и состав сверены.** `1` файл, `2` блока, `+62 / −14`, всего `76 ≤ 80` строк. Исходная и итоговая стороны обоих блоков построчно совпадают с 80.284. Новых публичных методов и посторонних блоков нет. `FAIL` сборщика 80.285 относился к локальному дереву с предварительными правками, которых в diff PR нет. [Сборка 80.285](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.285-builder-5a-apply.md:7) · [Интеграция 80.286](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.286-integrator-pr-5a.md:17)

### Полный diff PR

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index b51f618..cc48a0f 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -5652,32 +5652,58 @@ protected function processPaymentsForBooking(string $kintBookingId, int $dealId,
         if ($force) {
             $this->store->saveState($key, '');
         }
-        if ($this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {
-            return 0;
+        if ($this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] base unchanged (cheap)")) {
+            $queued = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $sig, enumOnly: true);
+            return $queued === [] ? 0 : 1;
         }
         $this->validatePaymentStatus($status);
 
         $pendingBefore = $this->pendingWrites;
         $acceptancesComplete = $this->applyAcceptances($kintBookingId, $dealId, $force);
 
-        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $force);
+        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $sig, $force);
         if ($acceptancesComplete) {
             $this->rememberBillingSignature($key, $sig, $pendingBefore);
         }
         return $fields === [] ? 0 : 1;
     }
 
+    /** Classify only an explicit status or a booking invoice total with sufficient paid evidence. */
+    private static function paymentEnumLabel(array $source, array $fields): ?string
+    {
+        if (trim((string)($source['СтатусОплаты'] ?? '')) !== '') {
+            return FieldMapper::paymentStatus($source);
+        }
+        $invoiced = $fields['UF_CRM_KINT_INVOICED_TOTAL'] ?? null;
+        $paid = $fields['UF_CRM_KINT_PAID_TOTAL'] ?? null;
+        if ($invoiced === null || !is_finite($invoiced) || $invoiced < 0
+            || ($invoiced > 0 && ($paid === null || !is_finite($paid)))) {
+            return null;
+        }
+        return FieldMapper::paymentStatus(['Выставлено' => $invoiced, 'Оплачено' => $paid]);
+    }
+
     /**
      * Queue changed deal payment fields using confirmed invoice totals and current paid totals.
      *
-     * @return array The mapped deal fields, including when the projection is unchanged.
+     * @return array Mapped fields on a full pass, queued fields on an enum-only retry.
      */
-    private function queuePaymentProjection(string $kintBookingId, int $dealId, array $status, bool $force = false): array
-    {
-        $snapshot = json_decode(
-            $this->store->getState('billing:invoice-rows:v1:' . $dealId . ':' . rawurlencode($kintBookingId)) ?? '',
-            true,
-        );
+    private function queuePaymentProjection(
+        string $kintBookingId,
+        int $dealId,
+        array $status,
+        string $sig,
+        bool $force = false,
+        bool $enumOnly = false
+    ): array {
+        $suffix = $dealId . ':' . rawurlencode($kintBookingId);
+        $enumKey = 'payment-enum:v1:' . $suffix;
+        $confirmed = $this->store->getState($enumKey) ?? '';
+        if ($enumOnly && preg_match("/^{$sig}:[1-9][0-9]*$/D", $confirmed) === 1) {
+            return [];
+        }
+        $snapshotRaw = $this->store->getState('billing:invoice-rows:v1:' . $suffix) ?? '';
+        $snapshot = json_decode($snapshotRaw, true);
         $source = $status;
         $snapshotRowsHash = '';
         $invoiceAlias = 'invoices-' . $dealId;
@@ -5701,14 +5727,36 @@ private function queuePaymentProjection(string $kintBookingId, int $dealId, arra
         if ($force) {
             $this->store->saveState($stateKey, '');
         }
-        if ($fields !== [] && !$this->lazy->unchangedSince($stateKey, $marker, '')) {
+        $send = [];
+        $states = [];
+        if (!$enumOnly && $fields !== [] && !$this->lazy->unchangedSince($stateKey, $marker, '')) {
+            $send = $fields;
+            $states[$stateKey] = $marker;
+        }
+        $enumFields = $fields;
+        if ($snapshotRaw !== '' && $snapshotRowsHash === '') {
+            unset($enumFields['UF_CRM_KINT_INVOICED_TOTAL']);
+        }
+        $label = self::paymentEnumLabel($source, $enumFields);
+        $enumField = FieldMapper::PAYMENT_STATUS_ENUM_FIELD;
+        if ($label !== null && $sig === hash('sha256', serialize([$status, $snapshotRaw]))) {
+            $id = $this->statusEnumId($enumField, $label);
+            if ($id > 0 && ($force || $confirmed !== "$sig:$id")) {
+                $send[$enumField] = $id;
+                $states[$enumKey] = "$sig:$id";
+            }
+        }
+        if ($confirmed !== '' && ($force || isset($states[$enumKey]))) {
+            $this->store->saveState($enumKey, '');
+        }
+        if ($send !== []) {
             $alias = "payment-$paymentId";
-            $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
+            $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $send]];
             $this->pendingBillingMappings[$alias][$paymentId] = 'payment';
-            $this->pendingBatchStates[$alias][$stateKey] = $marker;
+            $this->pendingBatchStates[$alias] = $states;
             $this->store->info("payment[$paymentId] queued for deal[$dealId]");
         }
-        return $fields;
+        return $enumOnly ? $send : $fields + $send;
     }
 
     private function unchangedBilling(string $key, ?string $signature, string $skipMessage): bool
```

## Итог

FAIL

REVIEW: sha=fb8c1dfa7f42da8947818b43cd562f6041f6587a verdict=FAIL rc=1 reason=missing-4h-4i-payment-reconciliation
