### Что сделано

В открытом [PR #631](https://github.com/arwoxbx24/kint-b24/pull/631) обновлён `src/SyncEngine.php`.

| Проверка | Результат |
|---|---|
| База `main` | `0f3885f020fb3ebec1b1aae3ed74f2b20907219c` |
| Старый head | `aec62e67b346270bec723a4242c3f9161a2b2baa` |
| Новый head | `6acb0ccef68dee3b349c3af38b40196dd155d9ae` |
| Локальный `numstat` | 1 файл, 63 добавления и 4 удаления, всего 67 из 80 допустимых строк |
| SHA-256 локального файла и файла в новом коммите | `170895b6f5848b0071c90f2a29957a8f5292d58536adf4a9366f706cc542f80c` |

`gh pr checks 631 --watch --interval 10` завершился с кодом `0`. Проверка `test` прошла за 26 секунд. Снимок `check-runs` для нового head:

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

### Что это значит

Для команды, отправленной в Bitrix24, маркер `pending` сохраняется только после подтверждения успеха через `batchAliasSucceeded()` и до подтверждения записи outbox. Если после фильтрации полей отправлять нечего, маркер сохраняется локально перед подтверждением записи outbox. [Полный diff PR](https://github.com/arwoxbx24/kint-b24/pull/631/files)

Артефакты `07-builder-atom-80.180*.md`, `07-builder-atom-80.172*.md` и `10-reviewer-atom-80.174*.md` в рабочем дереве отсутствуют. Порядок операций проверен по опубликованному diff.

<details>
<summary>Полный вывод gh pr diff 631</summary>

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

</details>

### Итог

Стыки согласованы. CI подтверждён для нового head. PR остаётся открытым.

PASS
