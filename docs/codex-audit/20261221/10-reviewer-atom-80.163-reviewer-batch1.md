## Атом 80.163 — офлайн-ревью PR №630

Одобрено для SHA `ee8e34fec745116d36235c567f19990379a9c55f`. Снимок содержит ровно 3 согласованных изменения в `src/SyncEngine.php`. Блокирующих замечаний по diff нет.

### Снимок PR и CI

Из артефакта интегратора 80.162, строки 5–12. [Снимок PR №630](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.162-integrator-pr-batch1.md:5)

> Атом 80.162 опубликован в [PR №630](https://github.com/arwoxbx24/kint-b24/pull/630) из `codex/80-functional-batch1` в `main`.
>
> Base `f0961bdfd10b5ed4150b316f3bf5e50b1cd1ab20`, head `ee8e34fec745116d36235c567f19990379a9c55f`.
>
> SHA-256 локального и опубликованного файла совпал: `65a864401b81672d86c53b4dc554aa07de42063a6044b0b36524cebfc4ba2161`. Git blob `c5f11eaeaf432150c97c34c14d2862e13260819e`.
>
> `gh pr checks --watch` завершился с кодом `0`. Проверка `test` прошла за 26 с. API `check-runs` вернул 1 запись со статусом `completed`, результатом `success` и `head_sha` `ee8e34fec745116d36235c567f19990379a9c55f`. [GitHub Actions](https://github.com/arwoxbx24/kint-b24/actions/runs/50825613795/job/156859275563)

`head_sha` совпадает с head PR по всем 40 символам. Base совпадает с заданным SHA и базой патча 80.161. Префикс опубликованного blob `c5f11ea` совпадает с `index` в diff. Сведения о CI и SHA-256 взяты из сохранённого снимка.

### Сверка изменений

В полном diff 1 файл, 3 фрагмента, `+24/−7`, всего 31 строка при лимите 80. Diff PR совпадает с diff сборки 80.161 после нормализации подписей функций в заголовках `@@`. Изменённые строки каждого фрагмента совпадают с патчем соответствующего атома. Артефакт 80.112 подтверждает все 3 якоря. [Сборка 80.161](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.161-builder-functional-batch1.md:1) · [Якоря 80.112](/root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.112-analyst-accepted-anchors.md:14)

| Атом | Место в diff | Проверенное поведение |
|---|---|---|
| 80.83 | `refreshMappedInvoices`, `+18/−4` | Пакет счетов отправляется до платёжного прохода. При ошибке счета или неподтверждённой записи платежи пропускаются. Для поставленного в очередь обновления счета проверяется ACK. Платёжный вызов максимум 1 на сделку, с `$repairPayments` в качестве флага принудительного режима. Возвращённое им значение прибавляется к счётчику только при ремонте. [Патч 80.83](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.83-builder-refreshmapped-single-repair.md.err:1030) |
| 80.80 | `applyAcceptances`, `+6/−1` | 3 агрегата удаляются до вычисления подписи и постановки акцепта в очередь. Ключ подписи меняется на `acceptance:$paymentId`, тип привязки `payment` сохраняется. [Патч 80.80](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.80-builder-acceptance-separate.md.err:669) |
| 80.92 | `confirmInvoiceRows`, `+0/−2` | Удаляются только 2 проверки `UF_CRM_KINT_INVOICED_TOTAL`. Проверки ID, суммы, совпадения отправленной команды и строгого `true`, а также `invoicedTotal` в сохраняемом снимке остаются. [Патч 80.92](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.92-builder-confirm-invoice-rows-fix.md.err:458) |

### Полный diff PR №630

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

PASS

REVIEW: sha=ee8e34fec745116d36235c567f19990379a9c55f verdict=PASS rc=0
