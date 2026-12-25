PASS

Атом 80.173. Стыки согласованы по критериям атома. PR #631 для атомов 80.87 и 80.88 открыт, слияние не выполнялось. [PR #631](https://github.com/arwoxbx24/kint-b24/pull/631)

- Ветка `codex/80-recalc-marker` → `main`
- Base `0f3885f020fb3ebec1b1aae3ed74f2b20907219c`
- Head `aec62e67b346270bec723a4242c3f9161a2b2baa`
- Сравнение `MAIN...head` показало 1 файл, `src/SyncEngine.php`, 51 добавление и 2 удаления. Всего 53 строки при лимите 80.
- SHA-256 локального файла и файла, скачанного с точного head, совпал: `657a66d20312ff8b081d0de2e4209cccb1a2b3bf9adb2ecd37cb0d50a907a00c`.
- `gh pr checks 631 --watch --interval 10` завершился с кодом `0`. Проверка `test` прошла за 31 с. [Запуск CI](https://github.com/arwoxbx24/kint-b24/actions/runs/50827649442/job/156866353515)

Артефакты сборки 80.172, 80.87 и 80.88 в рабочем дереве не найдены.

```json
{
  "total_count": 1,
  "check_runs": [
    {
      "name": "test",
      "head_sha": "aec62e67b346270bec723a4242c3f9161a2b2baa",
      "status": "completed",
      "conclusion": "success",
      "html_url": "https://github.com/arwoxbx24/kint-b24/actions/runs/50827649442/job/156866353515"
    }
  ]
}
```

**Полный `gh pr diff 631`**

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index c5f11ea..b13f819 100644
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
@@ -1363,6 +1371,35 @@ private function drainOutbox(): array
                 $blockedAliases[$alias] = true;
                 continue;
             }
+            $dealUpdate = $command['method'] === 'crm.deal.update';
+            $billingAlias = $dealUpdate && preg_match('/^(?:invoices|payment|acceptance)-/', $alias) === 1;
+            $hasAggregates = ($dealAdd || $dealUpdate) && is_array($fields)
+                && array_intersect_key($fields, $aggregateFields) !== [];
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
+                if ($alias === "invoices-$dealId") {
+                    $this->store->saveState("invoices-cheap:$billingRef", '');
+                    $this->store->saveState("invoices:$billingRef", '');
+                }
+                $recalcKey = "billing:recalc:v1:$dealId:" . rawurlencode($billingRef);
+                $this->store->saveState($recalcKey, 'pending');
+
+                $fields = $billingAlias ? [] : array_diff_key($fields, $aggregateFields);
+                if ($fields === []) {
+                    $this->store->ackOutbox((int)$row['id']);
+                    continue;
+                }
+                $command['params']['fields'] = $fields;
+            }
             if (!$dealAdd && !$this->hasCurrentContactProof($command['method'], $command['params'], replay: true)) {
                 $reason = 'stale_contact_projection';
                 if ($command['method'] === 'crm.deal.update' && count($refs) === 1 && $this->mappedDealId($refs[0]) === $dealId) {
@@ -1756,9 +1793,21 @@ public function syncPayments(): int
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
