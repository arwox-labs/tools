## Атом 80.182. Офлайн-ревью PR #631

### Что проверено

| Параметр | Значение |
|---|---|
| PR | [#631](https://github.com/arwoxbx24/kint-b24/pull/631) |
| База `main` | `0f3885f020fb3ebec1b1aae3ed74f2b20907219c` |
| Предыдущий head | `aec62e67b346270bec723a4242c3f9161a2b2baa` |
| Новый head | `6acb0ccef68dee3b349c3af38b40196dd155d9ae` |
| Объём по пересчёту полного diff | 1 файл `src/SyncEngine.php`, 7 фрагментов, `+63 / −4`, всего 67 из 80 допустимых строк |
| SHA-256 `src/SyncEngine.php` на новом head и локально, по отчёту интегратора | `170895b6f5848b0071c90f2a29957a8f5292d58536adf4a9366f706cc542f80c` |
| SHA-256 `src/SyncEngine.php` на предыдущем head и локально, по предыдущему ревью | `657a66d20312ff8b081d0de2e4209cccb1a2b3bf9adb2ecd37cb0d50a907a00c` |
| SHA-256 полного diff из снимка, пересчитан при ревью | `ab8456d29e8e0dfaeda717281cc69da2718bb12d0b91899aff0bce14d76567ee` |

Снимок `80.181` привязывает успешный check run к новому head побайтовым совпадением SHA. [Артефакт интегратора](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.181-integrator-update-recalc.md:13)

> `gh pr checks 631 --watch --interval 10` завершился с кодом `0`. Проверка `test` прошла за 26 секунд.

```json
{
  "total_count": 1,
  "check_runs": [
    {
      "name": "test",
      "head_sha": "6acb0ccef68dee3b349c3af38b40196dd155d9ae",
      "status": "completed",
      "conclusion": "success",
      "html_url": "https://github.com/arwoxbx24/kint-b24/actions/runs/50829410596/job/156872444524"
    }
  ]
}
```

Пересчитанные SHA-256 входных артефактов

| Артефакт | SHA-256 |
|---|---|
| [Интеграция 80.181](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.181-integrator-update-recalc.md) | `8cd97015bf0cb23e8164431e539eb792d475407abfe7a0c2a8a93180deacba7a` |
| [Исправление 80.180](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.180-builder-recalc-fix.md) | `d0ea9bbc93f0b34c167d295e0dca9580429c9c627a8a69023c76b42f0918902a` |
| [Предыдущее ревью 80.174](/root/workspaces/tools/docs/codex-audit/20261221/10-reviewer-atom-80.174-reviewer-recalc.md) | `e495570357aa13fab61febf60f3b590c0d9475bbf10c6fb03e3f505fb541c055` |
| [Потребление маркера 80.88](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.88-builder-syncpayments-recalc.md) | `a84f794aacd0fae2ffa20c5e32ee6f71965ae98cbd97ad6b68c068f134fb231f` |

### Что это значит

- **Смешанная запись.** На строке 1392 вычисляется ключ `"billing:recalc:v1:$dealId:" . rawurlencode($billingRef)`. На строке 1455 `$sentRows[] = [$row, $recalcKey, $clearInvoiceCache, $refs[0] ?? null];` переносит ключ к обработке результата. После `$this->b24->batchAll($commands);` на строке 1463 результат проверяется через `batchAliasSucceeded()` на строке 1473. Успешная ветка сохраняет `$this->store->saveState($recalcKey, 'pending');` на строке 1502 перед `$this->store->ackOutbox((int)$row['id']);` на строке 1504. [Diff PR](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.181-integrator-update-recalc.md:86), [выдержка исполнителя](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.180-builder-recalc-fix.md:18)
- **Запись только с биллинговым обновлением.** В ветке `if ($fields === [])` строка 1400 сохраняет `$this->store->saveState($recalcKey, 'pending');`, строка 1401 выполняет `$this->store->ackOutbox((int)$row['id']);`, строка 1402 завершает обработку через `continue`. Для `invoices-$dealId` оба ключа кеша очищаются перед сохранением маркера. [Diff PR](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.181-integrator-update-recalc.md:90)
- **Ошибки.** При неподтверждённом сопоставлении сделки `failOutbox(..., 'billing_recalc_mapping_unconfirmed')` на строке 1385 и `continue` на строке 1387 предшествуют вычислению ключа и сохранению маркера. При неуспешном результате Bitrix24 ветка `if (!$this->batchAliasSucceeded($row['method'], $alias, $results))` вызывает `$this->store->failOutbox((int)$row['id'], $error);` на строке 1477 и выполняет `continue;` на строке 1480. Запись `pending` на строке 1502 недостижима из этой ветки. Прежний дефект 80.174, при котором неуспешная отправка могла оставить `pending`, исправлен. [Diff PR](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.181-integrator-update-recalc.md:76), [ветка ошибки](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.180-builder-recalc-fix.md:23), [дефект 80.174](/root/workspaces/tools/docs/codex-audit/20261221/10-reviewer-atom-80.174-reviewer-recalc.md:3)
- **Потребление маркера.** Под `withBillingLock()` проверка `$this->store->getState($recalcKey) === 'pending'` выставляет `$forceRecalc` и передаёт его в `processPaymentsForBooking($ref, $dealId, $forceRecalc)`. `finally` присваивает `$unconfirmed = $this->flushBatches();`. Очистка через `$this->store->saveState($recalcKey, '');` достижима после возврата из расчёта при `$unconfirmed === 0` и непустом `payments-cheap`. Защитный `return`, исключение или ненулевое число неподтверждённых записей сохраняют маркер. Тело фрагмента `syncPayments()` совпадает с предыдущим diff и соответствует 80.88. [Diff PR](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.181-integrator-update-recalc.md:137), [артефакт 80.88](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.88-builder-syncpayments-recalc.md:6)

### Полный diff PR #631 из снимка 80.181

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index c5f11ea..2fee9cc 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -1307,6 +1307,9 @@ private static function isTargetedNotFound(B24Exception $e, string $entity): boo
             ) === 1;
     }
 
+    /**
+     * Replay queued writes, persisting recalculation for old billing updates before acknowledging them.
+     */
     private function drainOutbox(): array
     {
         $portalHash = hash('sha256', rtrim($this->config->b24WebhookUrl(), '/'));
@@ -1328,6 +1331,11 @@ private function drainOutbox(): array
             $mappedRefs[(int)$mapping['b24_id']][] = (string)$mapping['kint_id'];
         }
         $verifiedRefs = [];
+        $aggregateFields = [
+            'UF_CRM_KINT_INVOICED_TOTAL' => true,
+            'UF_CRM_KINT_PAID_TOTAL' => true,
+            'UF_CRM_KINT_BALANCE' => true,
+        ];
         $adds = array_filter($rows, static fn(array $row): bool => strtolower($row['method']) === 'crm.deal.add');
         foreach ([...$adds, ...array_diff_key($rows, $adds)] as $row) {
             $alias = $row['alias'];
@@ -1363,6 +1371,38 @@ private function drainOutbox(): array
                 $blockedAliases[$alias] = true;
                 continue;
             }
+            $dealUpdate = $command['method'] === 'crm.deal.update';
+            $billingAlias = $dealUpdate && preg_match('/^(?:invoices|payment|acceptance)-/', $alias) === 1;
+            $hasAggregates = ($dealAdd || $dealUpdate) && is_array($fields)
+                && array_intersect_key($fields, $aggregateFields) !== [];
+            $recalcKey = null;
+            $clearInvoiceCache = false;
+            if ($billingAlias || $hasAggregates) {
+                if (!$dealUpdate || count($refs) !== 1 || $this->mappedDealId($refs[0]) !== $dealId
+                    || $this->dealReconcileBlocked($refs[0]) || $this->unresolvedDealCreate($refs[0])
+                    || (str_starts_with($alias, 'invoices-') && $alias !== "invoices-$dealId")
+                ) {
+                    $this->store->failOutbox((int)$row['id'], 'billing_recalc_mapping_unconfirmed');
+                    $blockedAliases[$alias] = true;
+                    continue;
+                }
+
+                $billingRef = $refs[0];
+                $clearInvoiceCache = $alias === "invoices-$dealId";
+                $recalcKey = "billing:recalc:v1:$dealId:" . rawurlencode($billingRef);
+
+                $fields = $billingAlias ? [] : array_diff_key($fields, $aggregateFields);
+                if ($fields === []) {
+                    if ($clearInvoiceCache) {
+                        $this->store->saveState("invoices-cheap:$billingRef", '');
+                        $this->store->saveState("invoices:$billingRef", '');
+                    }
+                    $this->store->saveState($recalcKey, 'pending');
+                    $this->store->ackOutbox((int)$row['id']);
+                    continue;
+                }
+                $command['params']['fields'] = $fields;
+            }
             if (!$dealAdd && !$this->hasCurrentContactProof($command['method'], $command['params'], replay: true)) {
                 $reason = 'stale_contact_projection';
                 if ($command['method'] === 'crm.deal.update' && count($refs) === 1 && $this->mappedDealId($refs[0]) === $dealId) {
@@ -1412,7 +1452,7 @@ private function drainOutbox(): array
                 continue;
             }
             $commands[$alias] = $command;
-            $sentRows[] = $row;
+            $sentRows[] = [$row, $recalcKey, $clearInvoiceCache, $refs[0] ?? null];
         }
         if ($commands === []) {
             return $blockedAliases;
@@ -1427,7 +1467,7 @@ private function drainOutbox(): array
         }
 
         $results = $this->b24->lastBatchResults();
-        foreach ($sentRows as $row) {
+        foreach ($sentRows as [$row, $recalcKey, $clearInvoiceCache, $billingRef]) {
             $alias = $row['alias'];
             $outcome = $results[$alias] ?? null;
             if (!$this->batchAliasSucceeded($row['method'], $alias, $results)) {
@@ -1454,6 +1494,13 @@ private function drainOutbox(): array
             } else {
                 $this->recordBatchChange($command);
             }
+            if ($clearInvoiceCache) {
+                $this->store->saveState("invoices-cheap:$billingRef", '');
+                $this->store->saveState("invoices:$billingRef", '');
+            }
+            if ($recalcKey !== null) {
+                $this->store->saveState($recalcKey, 'pending');
+            }
             $this->store->ackOutbox((int)$row['id']);
         }
 
@@ -1756,9 +1803,21 @@ public function syncPayments(): int
                 $dealId = (int)$row['b24_id'];
                 $this->withBillingLock($ref, $dealId, function () use ($ref, $dealId): void {
                     try {
-                        $this->processPaymentsForBooking($ref, $dealId);
+                        $recalcKey = "billing:recalc:v1:$dealId:" . rawurlencode($ref);
+                        $forceRecalc = $this->store->getState($recalcKey) === 'pending';
+                        if ($forceRecalc && ($this->bookingRefQuarantined($ref)
+                            || $this->dealReconcileBlocked($ref) || $this->unresolvedDealCreate($ref))
+                        ) {
+                            return;
+                        }
+                        $this->processPaymentsForBooking($ref, $dealId, $forceRecalc);
                     } finally {
-                        $this->flushBatches();
+                        $unconfirmed = $this->flushBatches();
+                    }
+                    if ($forceRecalc && $unconfirmed === 0
+                        && ($this->store->getState("payments-cheap:$ref") ?? '') !== ''
+                    ) {
+                        $this->store->saveState($recalcKey, '');
                     }
                 });
             } catch (\Throwable $e) {
```

### Итог

Одобрено по офлайн-ревью. Исправление переносит запись маркера смешанной операции за подтверждение Bitrix24, а ошибка пропускает запись маркера. Остальные критерии выполнены, других блокирующих дефектов в diff не выявлено. Статус CI и SHA-256 файла подтверждены снимком интегратора.

PASS

REVIEW: sha=6acb0ccef68dee3b349c3af38b40196dd155d9ae verdict=PASS rc=0
