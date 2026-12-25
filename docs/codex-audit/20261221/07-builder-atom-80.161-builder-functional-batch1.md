Атом 80.161 реализован в [src/SyncEngine.php](/tmp/opencode/kint-fresh/src/SyncEngine.php) на `main` (`f0961bdfd10b5ed4150b316f3bf5e50b1cd1ab20`). Изменён 1 файл, `+24/−7`, всего 31 строка из 80. Патч остался в рабочем дереве.

| Атом | Якорь в свежем `main` | Согласованный фрагмент `kint-b24-lego` |
|---|---|---|
| 80.92 | `confirmInvoiceRows`, строки 6289–6290, обе проверки `UF_CRM_KINT_INVOICED_TOTAL` | Строки 6365–6368, после проверки `INVOICE_AMOUNT` сразу следует `($attemptResults[$alias] ?? null) !== true`. Сравнение команды и `saveState` сохранены. |
| 80.80 | `FieldMapper::paymentFields($acceptance)`, строка 5760, и `$stateKey = "payment:$paymentId"`, строка 5765 | Строки 5834–5845, `unset` для 3 агрегатов перед вычислением подписи по ключу `acceptance:$paymentId`. Тип привязки `'payment'` сохранён. |
| 80.83 | `$failures += $this->processInvoicesForBooking($kintId, $dealId)`, строка 1713 | Строки 1770–1788, `flushBatches()` и подтверждение счёта перед 1 вызовом `processPaymentsForBooking(..., $repairPayments)`. Учёт ошибок соответствует исходнику, `min(50, $limit)` сохранён. |

Сопоставление всех 3 изменённых фрагментов с `kint-b24-lego` вернуло пустой diff. `git diff --check HEAD` завершился с кодом `0`. Проверки выполнены локально по исходнику и diff.

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
$ git diff --numstat HEAD -- src/SyncEngine.php
24	7	src/SyncEngine.php
$ git status --short --untracked-files=all
 M src/SyncEngine.php
```

Полный diff:

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index fd9d626..c5f11ea 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -1710,10 +1710,24 @@ class SyncEngine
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
@@ -5758,11 +5772,16 @@ class SyncEngine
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
@@ -6286,8 +6305,6 @@ class SyncEngine
             || (string)($fields['UF_CRM_KINT_INVOICE_ID'] ?? '') !== (string)$row['invoiceId']
             || !array_key_exists('UF_CRM_KINT_INVOICE_AMOUNT', $fields)
             || (float)$fields['UF_CRM_KINT_INVOICE_AMOUNT'] !== (float)$attempt['primaryAmount']
-            || !array_key_exists('UF_CRM_KINT_INVOICED_TOTAL', $fields)
-            || (float)$fields['UF_CRM_KINT_INVOICED_TOTAL'] !== (float)$attempt['invoicedTotal']
             || ($attemptResults[$alias] ?? null) !== true
         ) {
             return false;
```

PASS
