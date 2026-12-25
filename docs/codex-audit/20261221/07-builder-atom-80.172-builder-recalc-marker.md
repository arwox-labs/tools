Перенёс принятые 80.87 и 80.88 в `src/SyncEngine.php` на `main` `0f3885f020fb3ebec1b1aae3ed74f2b20907219c`. Сравнение `drainOutbox()` и `syncPayments()` с клоном завершилось с кодом `0` и пустым diff.

**Расхождение в задании.** Принятый 80.87 сохраняет `pending` после проверки привязки брони к сделке и до ACK. Для смешанного обновления маркер сохраняется до отправки оставшихся полей в Bitrix24. Требование записывать маркер после успешного обновления Bitrix24 осталось невыполненным, поскольку такой порядок расходится с требованием точно перенести принятый код. [Клон, 80.87](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1374) · [Клон, 80.88](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1814)

На исходном `main` блок подтверждения outbox заканчивался вызовом `$this->store->ackOutbox((int)$row['id']);` на строке `1457`. В цикле `syncPayments()` вызов `$this->processPaymentsForBooking($ref, $dealId);` на строке `1759` выполнялся внутри `withBillingLock`, а `finally` вызывал `$this->flushBatches();` на строке `1761`.

- `php -l src/SyncEngine.php` → код `0`, `No syntax errors detected in src/SyncEngine.php`.
- `git diff --numstat HEAD -- src/SyncEngine.php` → `51	2	src/SyncEngine.php`, всего `53/80` строк.
- `git diff --check HEAD` → код `0`. `git status --porcelain=v1 --untracked-files=all` → ` M src/SyncEngine.php`. Изменён `1` файл. Коммитов и отправки не было.

Полный diff. Добавленные строки дословно совпадают с фрагментами клона.

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index c5f11ea..b13f819 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -1307,6 +1307,9 @@ class SyncEngine
             ) === 1;
     }
 
+    /**
+     * Replay queued writes, persisting recalculation for old billing updates before acknowledging them.
+     */
     private function drainOutbox(): array
     {
         $portalHash = hash('sha256', rtrim($this->config->b24WebhookUrl(), '/'));
@@ -1328,6 +1331,11 @@ class SyncEngine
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
@@ -1363,6 +1371,35 @@ class SyncEngine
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
@@ -1756,9 +1793,21 @@ class SyncEngine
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

FAIL
