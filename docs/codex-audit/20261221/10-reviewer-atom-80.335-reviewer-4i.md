## Атом 80.335 / офлайн-ревью 4I

**PR #645 одобрен.** Блокирующих замечаний по DIFF 4I нет. Изменён 1 файл `src/SyncEngine.php`, `+71/-5`, всего 76 строк при лимите 80. Сравнение исходных и результирующих строк по координатам подтвердило совпадение с проектным DIFF 4I. Сборщик оформил добавление `finishPaymentAttempt()` отдельным блоком diff, поэтому в отчёте сборщика 7 блоков, а в проектном патче 6. Лишних изменений нет. [Сборщик, атом 80.333](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.333-builder-4i.md:5), [Дизайнер, атом 80.327](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.327-designer-4h-ci-fix.md:16)

- Открытая попытка обходит пропуск по сигнатуре и маркеру. При повторе код сверяет ID сделки и все поля команды. Неверный ID или отсутствующее поле блокирует обработку. При полном совпадении попытка закрывается без повторного `crm.deal.update`. [Diff сборщика](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.333-builder-4i.md:17)
- Подтверждение через batch требует отсутствия ошибки, результата для каждого alias и строгого `true` для платёжной команды. Перед записью mapping и маркеров `finishPaymentAttempt()` сверяет сделку, alias, команду, версию снимка и сохранённую попытку. Ключ попытки очищается последним. При неполном batch попытка остаётся в Store. [Diff сборщика](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.333-builder-4i.md:78)

### PR, хеши и CI

| Поле | Значение |
|---|---|
| PR | `#645` |
| База PR | `868b157adc789c4c975f7d9794419bd8ee099b15` |
| Голова `codex/80.4i-payment-reconcile2` | `b2ee730ad462912abe9f541304cd989ad53ab3b1` |
| Git blob до → после | `4492343e9e7403fa94a19940e22135d537aa1ed0` → `fbadc5a5dbed3fbfa2a180a4a67e4a6d3009eb77` |
| SHA-256 локального и опубликованного файла по отчёту интегратора | `31fdebaa55b34311e6ca815610b8b3e39b11621bd23f7696f4cc30c5e7056b21` |
| SHA-256 `gh pr diff 645` по отчёту интегратора | `6a57a2f4f9c4e7459a614be9a30697fca34ddf49c2327027d7f24609eb19e06b` |
| SHA-256 блока diff из артефакта сборщика, вычисленный офлайн | `3cf7048f332b4dffa3d8a1e33473bf344a3ee6fb8a3f784f6503e36f71b68e2c` |

Интегратор зафиксировал совпадение опубликованного diff с локальным после нормализации подписей в заголовках блоков. Связь локального патча с опубликованным установлена по этому свидетельству. В записи `check-runs` значение `head_sha` посимвольно совпадает с головой PR, `status=completed`, `conclusion=success`. Команда `gh pr checks 645 --watch --interval 10` завершилась с кодом `0`. [Интегратор, атом 80.334](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.334-integrator-pr-4i.md:5)

```json
{"conclusion":"success","head_sha":"b2ee730ad462912abe9f541304cd989ad53ab3b1","html_url":"https://github.com/arwoxbx24/kint-b24/actions/runs/50850810867/job/156947031646","id":156947031646,"name":"test","status":"completed"}
```

### Полный diff из артефакта сборщика

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index 4492343..fbadc5a 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -66,4 +66,6 @@ class SyncEngine
     /** @var array<string, array> */
     private array $pendingInvoiceAttempts = [];
+    /** @var array<string, array> Payment attempts attached to queued commands. */
+    private array $pendingPaymentAttempts = [];
     /** @var array<string, array{signature: string, aliases: list<string>}> */
     private array $pendingBillingSignatures = [];
@@ -5653,5 +5655,6 @@ class SyncEngine
             $this->store->saveState($key, '');
         }
-        if ($this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {
+        $open = (string)$this->store->getState('payment-attempt:v1:' . $dealId . ':' . rawurlencode($kintBookingId)) !== '';
+        if (!$open && $this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {
             return 0;
         }
@@ -5712,5 +5715,7 @@ class SyncEngine
             $this->store->saveState($stateKey, '');
         }
-        if ($fields !== [] && !$this->lazy->unchangedSince($stateKey, $marker, '')) {
+        $attemptKey = 'payment-attempt:v1:' . $dealId . ':' . rawurlencode($kintBookingId);
+        $retry = (string)$this->store->getState($attemptKey) !== '';
+        if ($fields !== [] && ($retry || !$this->lazy->unchangedSince($stateKey, $marker, ''))) {
             $alias = "payment-$paymentId";
             $command = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
@@ -5723,10 +5728,37 @@ class SyncEngine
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
+            $this->pendingPaymentAttempts[$alias] = $attempt;
             $this->pendingWrites[$alias] = $command;
-            $this->pendingBillingMappings[$alias][$paymentId] = 'payment';
-            $this->pendingBatchStates[$alias] = $attempt['states'];
             $this->store->info("payment[$paymentId] queued for deal[$dealId]");
         }
@@ -5734,4 +5766,24 @@ class SyncEngine
     }
 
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
+    }
+
     private function unchangedBilling(string $key, ?string $signature, string $skipMessage): bool
     {
@@ -6251,4 +6303,5 @@ class SyncEngine
 
         $results = $this->b24->lastBatchResults();
+        $complete = $batchError === null && array_diff_key($commands, $results) === [];
         $confirmed = [];
         foreach ($commands as $alias => $command) {
@@ -6259,4 +6312,17 @@ class SyncEngine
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
```

REVIEW: sha=b2ee730ad462912abe9f541304cd989ad53ab3b1 verdict=PASS rc=0
