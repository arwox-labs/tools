PASS

### Что сделано

Атом 80.162 опубликован в [PR №630](https://github.com/arwoxbx24/kint-b24/pull/630) из `codex/80-functional-batch1` в `main`. PR открыт, слияние не выполнялось. Локальные файлы не редактировались.

### Что это значит

- Base `f0961bdfd10b5ed4150b316f3bf5e50b1cd1ab20`, head `ee8e34fec745116d36235c567f19990379a9c55f`.
- GitHub compare подтвердил 1 файл, `src/SyncEngine.php`, 24 добавления и 7 удалений. Всего 31 изменённая строка при лимите 80.
- SHA-256 локального и опубликованного файла совпал: `65a864401b81672d86c53b4dc554aa07de42063a6044b0b36524cebfc4ba2161`. Git blob `c5f11eaeaf432150c97c34c14d2862e13260819e`.
- `gh pr checks --watch` завершился с кодом `0`. Проверка `test` прошла за 26 с. API `check-runs` вернул 1 запись со статусом `completed`, результатом `success` и `head_sha` `ee8e34fec745116d36235c567f19990379a9c55f`. [GitHub Actions](https://github.com/arwoxbx24/kint-b24/actions/runs/50825613795/job/156859275563)

### Итог

Стыки согласованы по критериям атома. Артефакт `07-builder-atom-80.161*.md` в рабочем дереве не найден. Результаты проверок записаны в описание PR.

<details>
<summary>Полный вывод gh pr diff 630</summary>

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index fd9d626..c5f11ea 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -1710,10 +1710,24 @@ public function refreshMappedInvoices(int $limit = 50): array
                         && ($this->store->getState("payments-cheap:$kintId") ?? '') !== '';
                 }
 
-                $failures += $this->processInvoicesForBooking($kintId, $dealId);
-                if ($repairPayments) {
-                    $this->store->info("billing-reconcile[booking=$kintId] forcing payment refresh");
-                    $failures += $this->processPaymentsForBooking($kintId, $dealId, true);
+                $invoiceFailures = $this->processInvoicesForBooking($kintId, $dealId);
+                $failures += $invoiceFailures;
+                $invoiceAlias = "invoices-$dealId";
+                $invoiceQueued = isset($this->pendingWrites[$invoiceAlias]);
+                $unconfirmed = $this->flushBatches();
+                $failures += $unconfirmed;
+
+                if ($invoiceFailures === 0 && $unconfirmed === 0) {
+                    if ($invoiceQueued && !$this->batchAliasSucceeded('crm.deal.update', $invoiceAlias, $this->b24->lastBatchResults())) {
+                        throw new \RuntimeException('Invoice update did not receive an acknowledgment');
+                    }
+                    if ($repairPayments) {
+                        $this->store->info("billing-reconcile[booking=$kintId] forcing payment refresh");
+                    }
+                    $paymentFailures = $this->processPaymentsForBooking($kintId, $dealId, $repairPayments);
+                    if ($repairPayments) {
+                        $failures += $paymentFailures;
+                    }
                 }
                 $this->store->touchMappedDeal($kintId);
                     } finally {
@@ -5758,11 +5772,16 @@ private function applyAcceptances(string $kintBookingId, int $dealId, bool $forc
                     continue;
                 }
                 $fields = FieldMapper::paymentFields($acceptance);
+                unset(
+                    $fields['UF_CRM_KINT_INVOICED_TOTAL'],
+                    $fields['UF_CRM_KINT_PAID_TOTAL'],
+                    $fields['UF_CRM_KINT_BALANCE'],
+                );
                 if ($fields === []) {
                     continue;
                 }
 
-                $stateKey = "payment:$paymentId";
+                $stateKey = "acceptance:$paymentId";
                 $hash     = hash('sha256', json_encode($fields, JSON_THROW_ON_ERROR));
                 if ($force) {
                     $this->store->saveState($stateKey, '');
@@ -6286,8 +6305,6 @@ private function confirmInvoiceRows(array $attempt, string $alias, array $sentCo
             || (string)($fields['UF_CRM_KINT_INVOICE_ID'] ?? '') !== (string)$row['invoiceId']
             || !array_key_exists('UF_CRM_KINT_INVOICE_AMOUNT', $fields)
             || (float)$fields['UF_CRM_KINT_INVOICE_AMOUNT'] !== (float)$attempt['primaryAmount']
-            || !array_key_exists('UF_CRM_KINT_INVOICED_TOTAL', $fields)
-            || (float)$fields['UF_CRM_KINT_INVOICED_TOTAL'] !== (float)$attempt['invoicedTotal']
             || ($attemptResults[$alias] ?? null) !== true
         ) {
             return false;
```

</details>
