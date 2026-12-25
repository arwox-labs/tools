## Что сделано

Атом 80.304. Подготовлены 3 последовательных diff для `src/SyncEngine.php`. Для каждого префикса серии `git apply --check --verbose -` вернул `0`. Проверка выполнялась в памяти. Файлы не записывались, тесты не запускались.

**Расхождение базы:** рабочее дерево чистое, но локальный `main` указывает на `7e8be89e46d4562ca2ca28e6e034902964078307`. Запрошенный `9ed8298ff8b652d3f176dd79abcdce9e1c7f1062` отстаёт на 1 коммит. На обеих ревизиях Git-объект `src/SyncEngine.php` идентичен — `b51f618775b1a2779f200e5cb5cce77326168992`. Поэтому координаты и содержимое исходной стороны 4H подходят обеим ревизиям.

| Diff | Проверенная входная версия | Якорь на входе | Добавлено | Удалено | Всего |
|---|---|---|---:|---:|---:|
| 4H | Чистый `main` | 5697 — `$fields = FieldMapper::paymentFields($source);` | 35 | 10 | 45 |
| 4I | После 4H | 6255 — `$results = $this->b24->lastBatchResults();` | 68 | 5 | 73 |
| 5A | После 4H + 4I | 5669 — `$acceptancesComplete = $this->applyAcceptances($kintBookingId, $dealId, $force);` | 60 | 15 | 75 |

### 4H

```diff
BEGIN DIFF 4H
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -66,4 +66,6 @@
     /** @var array<string, array> */
     private array $pendingInvoiceAttempts = [];
+    /** @var array<string, array> Payment attempts attached to queued commands. */
+    private array $pendingPaymentAttempts = [];
     /** @var array<string, array{signature: string, aliases: list<string>}> */
     private array $pendingBillingSignatures = [];
@@ -5656,4 +5658,9 @@
             return 0;
         }
+        foreach (['Оплачено', 'ИтогоОплачено'] as $paidKey) {
+            if (!is_numeric($status[$paidKey] ?? null) || !is_finite((float)$status[$paidKey])) {
+                unset($status[$paidKey]);
+            }
+        }
         $this->validatePaymentStatus($status);
 
@@ -5661,5 +5668,5 @@
         $acceptancesComplete = $this->applyAcceptances($kintBookingId, $dealId, $force);
 
-        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $force);
+        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $snapshotRaw, $force);
         if ($acceptancesComplete) {
             $this->rememberBillingSignature($key, $sig, $pendingBefore);
@@ -5673,10 +5680,12 @@
      * @return array The mapped deal fields, including when the projection is unchanged.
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
+        string $snapshotRaw,
+        bool $force = false
+    ): array {
+        $snapshot = json_decode($snapshotRaw, true);
         $source = $status;
         $snapshotRowsHash = '';
@@ -5688,9 +5697,12 @@
             && (string)($snapshot['ref'] ?? '') === $kintBookingId
             && array_key_exists('invoicedTotal', $snapshot)
-            && is_numeric($snapshot['invoicedTotal'])
+            && (string)($snapshot['rowsHash'] ?? '') !== ''
+            && is_numeric($snapshot['invoicedTotal']) && is_finite((float)$snapshot['invoicedTotal'])
         ) {
             unset($source['ИтогоНачислено']);
             $source['Выставлено'] = (float)$snapshot['invoicedTotal'];
             $snapshotRowsHash = (string)($snapshot['rowsHash'] ?? '');
+        } elseif ($snapshotRaw !== '') {
+            unset($source['Выставлено'], $source['ИтогоНачислено']);
         }
 
@@ -5704,7 +5716,20 @@
         if ($fields !== [] && !$this->lazy->unchangedSince($stateKey, $marker, '')) {
             $alias = "payment-$paymentId";
-            $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
+            $command = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
+            if ($this->mappedDealId($kintBookingId) !== $dealId || isset($this->pendingWrites[$alias])) {
+                throw new \RuntimeException('BLOCKED_PAYMENT_MAPPING_OR_ALIAS');
+            }
+            $attempt = [
+                'id' => bin2hex(random_bytes(16)), 'ref' => $kintBookingId, 'dealId' => $dealId,
+                'invoiceVersion' => hash('sha256', $snapshotRaw), 'alias' => $alias,
+                'command' => $command, 'paymentId' => $paymentId, 'states' => [$stateKey => $marker],
+            ];
+            $attemptKey = 'payment-attempt:v1:' . $dealId . ':' . rawurlencode($kintBookingId);
+            $wire = json_encode($attempt, JSON_THROW_ON_ERROR | JSON_PRESERVE_ZERO_FRACTION);
+            $this->store->saveState($attemptKey, $wire);
+            $this->pendingPaymentAttempts[$alias] = $attempt;
+            $this->pendingWrites[$alias] = $command;
             $this->pendingBillingMappings[$alias][$paymentId] = 'payment';
-            $this->pendingBatchStates[$alias][$stateKey] = $marker;
+            $this->pendingBatchStates[$alias] = $attempt['states'];
             $this->store->info("payment[$paymentId] queued for deal[$dealId]");
         }
END DIFF 4H
```

### 4I

```diff
BEGIN DIFF 4I
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -5655,5 +5655,6 @@
             $this->store->saveState($key, '');
         }
-        if ($this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {
+        $open = (string)$this->store->getState('payment-attempt:v1:' . $dealId . ':' . rawurlencode($kintBookingId)) !== '';
+        if (!$open && $this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {
             return 0;
         }
@@ -5714,5 +5715,7 @@
             $this->store->saveState($stateKey, '');
         }
-        if ($fields !== [] && !$this->lazy->unchangedSince($stateKey, $marker, '')) {
+        $attemptKey = 'payment-attempt:v1:' . $dealId . ':' . rawurlencode($kintBookingId);
+        $retry = (string)$this->store->getState($attemptKey) !== '';
+        if ($fields !== [] && ($retry || !$this->lazy->unchangedSince($stateKey, $marker, ''))) {
             $alias = "payment-$paymentId";
             $command = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
@@ -5725,14 +5728,60 @@
                 'command' => $command, 'paymentId' => $paymentId, 'states' => [$stateKey => $marker],
             ];
-            $attemptKey = 'payment-attempt:v1:' . $dealId . ':' . rawurlencode($kintBookingId);
+            $matches = false;
+            if ($retry) {
+                $deal = $this->readWithTelemetry(
+                    'deal_state', 'crm.deal.get', 'deal', (string)$dealId,
+                    fn () => $this->crmLookup->deal(['id' => $dealId]),
+                );
+                if (!BookingContactAdmission::matchesContactId($dealId, $deal)) {
+                    throw new \RuntimeException('BLOCKED_PAYMENT_READBACK');
+                }
+                $matches = true;
+                foreach ($command['params']['fields'] as $name => $expected) {
+                    if (!array_key_exists($name, $deal)) {
+                        throw new \RuntimeException('BLOCKED_PAYMENT_PARTIAL_READBACK');
+                    }
+                    $actual = $deal[$name];
+                    $equal = is_float($expected)
+                        ? is_numeric($actual) && (float)$actual === $expected
+                        : (is_string($actual) || is_int($actual)) && (string)$actual === (string)$expected;
+                    if (!$equal) {
+                        $matches = false;
+                    }
+                }
+            }
             $wire = json_encode($attempt, JSON_THROW_ON_ERROR | JSON_PRESERVE_ZERO_FRACTION);
             $this->store->saveState($attemptKey, $wire);
+            if ($matches) {
+                if (!$this->finishPaymentAttempt($attempt, $alias, $command)) {
+                    throw new \RuntimeException('BLOCKED_PAYMENT_VERSION');
+                }
+                return $fields;
+            }
             $this->pendingPaymentAttempts[$alias] = $attempt;
             $this->pendingWrites[$alias] = $command;
-            $this->pendingBillingMappings[$alias][$paymentId] = 'payment';
-            $this->pendingBatchStates[$alias] = $attempt['states'];
             $this->store->info("payment[$paymentId] queued for deal[$dealId]");
         }
         return $fields;
+    }
+
+    /** Under the billing lock, close the current attempt last so interrupted Store writes are retried. */
+    private function finishPaymentAttempt(array $attempt, string $alias, array $command): bool
+    {
+        $dealId = $attempt['dealId'];
+        $key = 'payment-attempt:v1:' . $dealId . ':' . rawurlencode($attempt['ref']);
+        $snapshotKey = 'billing:invoice-rows:v1:' . $dealId . ':' . rawurlencode($attempt['ref']);
+        if ($this->mappedDealId($attempt['ref']) !== $dealId || $attempt['alias'] !== $alias
+            || $attempt['command'] !== $command
+            || hash('sha256', (string)$this->store->getState($snapshotKey)) !== $attempt['invoiceVersion']
+            || json_decode((string)$this->store->getState($key), true) !== $attempt) {
+            return false;
+        }
+        $this->store->saveMapping($attempt['paymentId'], 'payment', $dealId);
+        foreach ($attempt['states'] as $stateKey => $value) {
+            $this->store->saveState($stateKey, $value);
+        }
+        $this->store->saveState($key, '');
+        return true;
     }
 
@@ -6254,4 +6303,5 @@
 
         $results = $this->b24->lastBatchResults();
+        $complete = $batchError === null && array_diff_key($commands, $results) === [];
         $confirmed = [];
         foreach ($commands as $alias => $command) {
@@ -6262,4 +6312,17 @@
             unset($this->pendingContactCompanyState[$alias], $this->pendingBillingMappings[$alias]);
 
+            $payment = $this->pendingPaymentAttempts[$alias] ?? null;
+            unset($this->pendingPaymentAttempts[$alias]);
+            if ($payment !== null) {
+                if ($complete && $outcome === true) {
+                    $this->recordBatchChange($command);
+                    if ($this->finishPaymentAttempt($payment, $alias, $command)) {
+                        $confirmed[$alias] = true;
+                        continue;
+                    }
+                }
+                $unconfirmed++;
+                continue;
+            }
             if ($this->batchAliasSucceeded($method, $alias, $results)) {
                 $invoiceAttempt = $this->pendingInvoiceAttempts[$alias] ?? null;
END DIFF 4I
```

### 5A

```diff
BEGIN DIFF 5A
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -5655,8 +5655,4 @@
             $this->store->saveState($key, '');
         }
-        $open = (string)$this->store->getState('payment-attempt:v1:' . $dealId . ':' . rawurlencode($kintBookingId)) !== '';
-        if (!$open && $this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {
-            return 0;
-        }
         foreach (['Оплачено', 'ИтогоОплачено'] as $paidKey) {
             if (!is_numeric($status[$paidKey] ?? null) || !is_finite((float)$status[$paidKey])) {
@@ -5664,4 +5660,8 @@
             }
         }
+        if ($this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] base unchanged (cheap)")) {
+            $queued = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $snapshotRaw, $sig, enumOnly: true);
+            return $queued === [] ? 0 : 1;
+        }
         $this->validatePaymentStatus($status);
 
@@ -5669,5 +5669,5 @@
         $acceptancesComplete = $this->applyAcceptances($kintBookingId, $dealId, $force);
 
-        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $snapshotRaw, $force);
+        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $snapshotRaw, $sig, $force);
         if ($acceptancesComplete) {
             $this->rememberBillingSignature($key, $sig, $pendingBefore);
@@ -5679,5 +5679,5 @@
      * Queue changed deal payment fields using confirmed invoice totals and current paid totals.
      *
-     * @return array The mapped deal fields, including when the projection is unchanged.
+     * @return array Mapped fields for a full pass, queued fields for an enum retry.
      */
     private function queuePaymentProjection(
@@ -5686,6 +5686,16 @@
         array $status,
         string $snapshotRaw,
-        bool $force = false
+        string $sig,
+        bool $force = false,
+        bool $enumOnly = false
     ): array {
+        $attemptKey = 'payment-attempt:v1:' . $dealId . ':' . rawurlencode($kintBookingId);
+        $pending = (string)$this->store->getState($attemptKey);
+        $open = $pending === '' ? [] : json_decode($pending, true, flags: JSON_THROW_ON_ERROR);
+        $enumKey = 'payment-enum:v1:' . $dealId . ':' . rawurlencode($kintBookingId);
+        $confirmed = (string)$this->store->getState($enumKey);
+        if ($enumOnly && !$open && preg_match("/^{$sig}:[1-9][0-9]*$/D", $confirmed) === 1) {
+            return [];
+        }
         $snapshot = json_decode($snapshotRaw, true);
         $source = $status;
@@ -5715,9 +5725,30 @@
             $this->store->saveState($stateKey, '');
         }
-        $attemptKey = 'payment-attempt:v1:' . $dealId . ':' . rawurlencode($kintBookingId);
-        $retry = (string)$this->store->getState($attemptKey) !== '';
-        if ($fields !== [] && ($retry || !$this->lazy->unchangedSince($stateKey, $marker, ''))) {
+        $states = [];
+        $send = [];
+        $retryBase = isset($open['states'][$stateKey]);
+        if ($retryBase && $fields === []) {
+            $this->store->saveState($stateKey, '');
+        }
+        if ($fields !== [] && ($retryBase || (!$enumOnly && !$this->lazy->unchangedSince($stateKey, $marker, '')))) {
+            $send = $fields;
+            $states[$stateKey] = $marker;
+        }
+        $enumField = FieldMapper::PAYMENT_STATUS_ENUM_FIELD;
+        $label = self::paymentEnumLabel($source, $fields);
+        if (isset($open['states'][$enumKey]) || ($force && $confirmed !== '')) {
+            $this->store->saveState($enumKey, 'unconfirmed');
+            $confirmed = 'unconfirmed';
+        }
+        if ($label !== null) {
+            $id = $this->statusEnumId($enumField, $label);
+            if ($id > 0 && ($force || $confirmed !== "$sig:$id")) {
+                $send[$enumField] = $id;
+                $states[$enumKey] = "$sig:$id";
+            }
+        }
+        if ($send !== []) {
             $alias = "payment-$paymentId";
-            $command = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
+            $command = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $send]];
             if ($this->mappedDealId($kintBookingId) !== $dealId || isset($this->pendingWrites[$alias])) {
                 throw new \RuntimeException('BLOCKED_PAYMENT_MAPPING_OR_ALIAS');
@@ -5726,8 +5757,8 @@
                 'id' => bin2hex(random_bytes(16)), 'ref' => $kintBookingId, 'dealId' => $dealId,
                 'invoiceVersion' => hash('sha256', $snapshotRaw), 'alias' => $alias,
-                'command' => $command, 'paymentId' => $paymentId, 'states' => [$stateKey => $marker],
+                'command' => $command, 'paymentId' => $paymentId, 'states' => $states,
             ];
             $matches = false;
-            if ($retry) {
+            if ($open || ($confirmed === 'unconfirmed' && isset($states[$enumKey]))) {
                 $deal = $this->readWithTelemetry(
                     'deal_state', 'crm.deal.get', 'deal', (string)$dealId,
@@ -5757,5 +5788,5 @@
                     throw new \RuntimeException('BLOCKED_PAYMENT_VERSION');
                 }
-                return $fields;
+                return $enumOnly ? [] : $fields;
             }
             $this->pendingPaymentAttempts[$alias] = $attempt;
@@ -5763,5 +5794,19 @@
             $this->store->info("payment[$paymentId] queued for deal[$dealId]");
         }
-        return $fields;
+        return $enumOnly ? $send : $fields + $send;
+    }
+
+    /** Classify payment only with explicit status or sufficient booking totals. */
+    private static function paymentEnumLabel(array $source, array $fields): ?string
+    {
+        if (trim((string)($source['СтатусОплаты'] ?? '')) !== '') {
+            return FieldMapper::paymentStatus($source);
+        }
+        $invoice = $fields['UF_CRM_KINT_INVOICED_TOTAL'] ?? null;
+        $paid = $fields['UF_CRM_KINT_PAID_TOTAL'] ?? null;
+        if ($invoice === null || !is_finite($invoice) || $invoice < 0 || ($invoice > 0 && $paid === null)) {
+            return null;
+        }
+        return FieldMapper::paymentStatus(['Выставлено' => $invoice, 'Оплачено' => $paid]);
     }
 
END DIFF 5A
```

## Что это значит

- **4H.** Перед постановкой команды в очередь Store получает ID попытки, привязку брони к сделке, версию снимка счетов, alias, точную команду и значения маркеров. Числовой `0` проходит проверку. Если оба источника оплаченного итога неизвестны, `paymentFields()` опускает `PAID_TOTAL` и `BALANCE`. [FieldMapper.php](/tmp/opencode/kint-fresh/src/FieldMapper.php:271)
- **4I.** При `A→B→A` открытая попытка `B` требует сверить текущую карточку с желаемой проекцией `A`. Совпадение позволяет завершить попытку без записи в CRM. При расхождении требуется новая команда. Отсутствующий alias или частичный batch оставляет попытку открытой. Mapping и маркеры записываются до очистки попытки, поэтому прерванная запись Store допускает повтор под существующим платежным lock. [SyncEngine.php](/tmp/opencode/kint-fresh/src/SyncEngine.php:1802)
- **5A.** Совпавшая базовая подпись направляет повтор до `applyAcceptances()`. При восстановлении словаря ставится только enum, если базовые поля уже подтверждены. Незавершённая базовая попытка сохраняет приоритет сверки. Подтверждение enum содержит подпись входа и доставленный положительный ID. [Контракт 80.206](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.206-designer-5ad-interface.md:25)
- **Смежные файлы.** Требуемых изменений в Store и FieldMapper — `0`. Проект использует существующие `getState()`, `saveState()`, `saveMapping()` и `PAYMENT_STATUS_ENUM_FIELD`. [Store.php](/tmp/opencode/kint-fresh/src/Store.php:148) · [FieldMapper.php](/tmp/opencode/kint-fresh/src/FieldMapper.php:19)

## Итог

Применимость, порядок, состав и арифметика подтверждены для 3/3 diff. Для формальной приёмки нужно согласование фактического HEAD: условие `HEAD = 9ed8298` не выполнено. Поведение при сбоях проверено по исходному коду, без исполнения.

FAIL
