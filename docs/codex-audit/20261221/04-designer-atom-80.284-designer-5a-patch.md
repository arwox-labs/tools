## Что сделано

**Атом 80.284. Проект патча 5a.1–5a.3 готов.** Патч затрагивает `1` файл, добавляет `62` строки и удаляет `14`. Итого `76 ≤ 80`, запас — `4` строки. Публичный интерфейс и конструктор сохранены.

База — `2a2c3d584e3792c9d5dd44d78abb568f971f1544`, Git-объект `src/SyncEngine.php` — `b51f618775b1a2779f200e5cb5cce77326168992`. Исходная сторона обоих фрагментов построчно совпала с объектом по указанным координатам. `git apply --check --verbose -` завершился с кодом `0` в рабочем дереве. Оба фрагмента там имеют смещение `−8` из-за существующих изменений выше платёжного участка. Файлы не записывались, тесты не запускались.

### Якоря до патча

| Назначение | Строка в целевом SHA | Точная цитата |
|---|---:|---|
| Словарь enum | 2940 | `private function statusEnumId(string $field, string $value): ?int` |
| Версия статуса и снимка | 5650 | `$sig = hash('sha256', serialize([$status, $snapshotRaw]));` |
| Дешёвый выход | 5655 | `if ($this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {` |
| Граница чтения акцептов | 5661 | `$acceptancesComplete = $this->applyAcceptances($kintBookingId, $dealId, $force);` |
| Полный платёжный проход | 5663 | `$fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $force);` |
| Нормализованные поля | 5697 | `$fields = FieldMapper::paymentFields($source);` |
| Маркер базовых полей | 5700 | `$marker = hash('sha256', json_encode([$fields, $snapshotRowsHash], JSON_THROW_ON_ERROR));` |
| Привязка маркера к alias | 5708 | `$this->pendingBatchStates[$alias][$stateKey] = $marker;` |

### Unified diff

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -5652,32 +5652,58 @@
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
+    }
+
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
     }
 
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
@@ -5701,14 +5727,36 @@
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

## Что это значит

Ключ `payment-enum:v1:{dealId}:{rawurlencode(ref)}` хранит подтверждение в формате `{sig}:{положительный enum ID}`. При совпавшем `payments-cheap` проверка вынесена в начало `enumOnly`. Совпадение подтверждения возвращает `0` до чтения словаря. При отсутствии ключа старые данные проходят узкую сверку. Эта ветка завершается до `applyAcceptances()` и при восстановлении словаря ставит в очередь только поле enum.

**Точки обновления подтверждения**

| Строки | Действие |
|---|---|
| После патча, 5745–5746 | `$send[$enumField] = $id` и `$states[$enumKey] = "$sig:$id"` связывают маркер с положительным ID в исходящей команде. |
| После патча, 5750 | `$this->store->saveState($enumKey, '')` снимает прежнее подтверждение перед повторной доставкой или принудительным ремонтом. |
| После патча, 5756 | `$this->pendingBatchStates[$alias] = $states` привязывает к `payment-{paymentId}` только маркеры полей текущей команды. |
| База, 6239, 6253, 6321 | `batchAliasSucceeded()` требует `$outcome === true` для `crm.deal.update`. Успешная ветка вызывает `$this->savePendingBatchStates($alias)`. |
| База, 6371–6372 | `foreach ($this->pendingBatchStates[$alias] ?? [] as $key => $value)` передаёт подтверждённую пару в `$this->store->saveState($key, $value)`. |
| База, 6263 | `unset($this->pendingBatchStates[$alias])` отбрасывает маркеры при `false`, отсутствующем alias или транспортной ошибке без подтверждённого результата этого alias. |

## Итог

`git apply --numstat -` вернул `62	14	src/SyncEngine.php`. Все части 5a.1–5a.3 поместились в лимит. Вердикт относится к проекту diff.

Для сквозной гарантии доставки остаются **2 зависимости**. **4h** должна сохранять до отправки идентичность платёжной попытки, привязку сделки, версию счетов, alias и проекцию, чтобы после перезапуска открытая попытка имела приоритет над сохранённой подписью. **4i** должна сверять ACK с этой попыткой и проверять фактическое поле CRM после неоднозначной отправки, включая `A→B→A`. На целевой базе проверка точной команды в `SyncEngine.php:6329–6351` обслуживает `invoices-{dealId}`. Строгий `true` для платёжного alias сам по себе не устанавливает актуальность версии после перезапуска. [Контракт 4h–4i](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.78-designer-master-decomposition.md:54)

PASS
