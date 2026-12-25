### Что сделано

В [PR #625](https://github.com/arwoxbx24/kint-b24/pull/625) добавлен P1-фикс атома 80.53. Теперь кандидат на запись попытки синхронизации счетов регистрируется только при `$failures === 0`. PR открыт, описание сохранено, слияния не было.

До обновления:

```json
{"baseRefOid":"031d2e732d192ea31a2278050d47ae7612887d32","body":"Atom 80.44: processInvoicesForBooking registers pendingInvoiceAttempts only for complete row candidates; partial sends keep existing fields; 1 file changed (36 lines); php -l clean.","headRefOid":"78e45c26215203d3dd7dfae4dd2caaecf1826203","number":625,"state":"OPEN"}
```

SHA файла в ветке до PUT: `ef5dd8d5f802ef55d008ea81b72752983d713a1a`.

После обновления:

```json
{"baseRefOid":"031d2e732d192ea31a2278050d47ae7612887d32","body":"Atom 80.44: processInvoicesForBooking registers pendingInvoiceAttempts only for complete row candidates; partial sends keep existing fields; 1 file changed (36 lines); php -l clean.","headRefOid":"9fb8728ba51b27a0c8eb5524f30e8211b354113c","number":625,"state":"OPEN","url":"https://github.com/arwoxbx24/kint-b24/pull/625"}
```

### Что это значит

CI завершился успешно на SHA `9fb8728ba51b27a0c8eb5524f30e8211b354113c`. Сравнение содержит ровно 1 файл, `src/SyncEngine.php`, и 36 изменённых строк при лимите 80. Удалённый и локальный SHA-256 совпадают.

`gh pr checks 625`

```text
test	pass	22s	https://github.com/arwoxbx24/kint-b24/actions/runs/50774383263/job/156684699376
```

GitHub compare

```json
{"files":[{"additions":35,"changes":36,"deletions":1,"filename":"src/SyncEngine.php","status":"modified"}]}
```

SHA-256 удалённого и локального файлов

```text
48795ae21bcd4a4203abaa2bac74052e102beb50208d623df84c61ea7f3fa740  -
48795ae21bcd4a4203abaa2bac74052e102beb50208d623df84c61ea7f3fa740  /tmp/opencode/kint-b24-lego/src/SyncEngine.php
```

SHA `main`

```text
031d2e732d192ea31a2278050d47ae7612887d32
```

`gh pr diff 625`

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index 3988f5b..2abf8c5 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -5071,7 +5071,8 @@ protected function processInvoicesForBooking(
             return $failures;
         }
 
-        $total = FieldMapper::invoicedTotalFromRows($valid) ?? 0.0;
+        $invoicedTotal = FieldMapper::invoicedTotalFromRows($valid);
+        $total = $invoicedTotal ?? 0.0;
 
         // UF_CRM_KINT_INVOICE_AMOUNT keeps its single-invoice meaning: the amount
         // of the primary (earliest) invoice. The multi-invoice sum is written to
@@ -5096,6 +5097,39 @@ protected function processInvoicesForBooking(
         if ($changed) {
             $alias = "invoices-{$dealId}";
             $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
+
+            unset($this->pendingInvoiceAttempts[$alias]);
+            $productRows = FieldMapper::invoiceProductRows($valid);
+            $rows = [];
+            $seenInvoiceIds = [];
+            foreach ($valid as $i => $invoice) {
+                $invoiceId = (string)$invoice['Идентификатор'];
+                $amount = FieldMapper::invoiceAmount($invoice);
+                if ($amount === null || !is_finite((float)$amount)
+                    || isset($seenInvoiceIds[$invoiceId]) || !isset($productRows[$i])) {
+                    break;
+                }
+                $seenInvoiceIds[$invoiceId] = true;
+                $rows[] = [
+                    'invoiceId' => $invoiceId,
+                    'productName' => (string)($productRows[$i]['PRODUCT_NAME'] ?? ''),
+                    'amount' => (float)$amount,
+                    'quantity' => (int)($productRows[$i]['QUANTITY'] ?? 1),
+                ];
+            }
+            if ($failures === 0 && $rows !== [] && count($rows) === count($valid) && $invoicedTotal !== null) {
+                $this->pendingInvoiceAttempts[$alias] = [
+                    'ref' => $kintBookingId,
+                    'dealId' => $dealId,
+                    'alias' => $alias,
+                    'command' => $this->pendingWrites[$alias],
+                    'rows' => $rows,
+                    'primaryAmount' => $rows[0]['amount'],
+                    'invoicedTotal' => (float)$invoicedTotal,
+                    'rowsHash' => hash('sha256', serialize($rows)),
+                ];
+            }
+
             $this->pendingBatchStates[$alias][$stateKey] = $hash;
             if (isset($fields['STAGE_ID'])) {
                 $this->pendingBatchStates[$alias]["deal-stage:$kintBookingId"] = (string)$fields['STAGE_ID'];
```

### Итог

Стыки согласованы в рамках атома 80.54. Все критерии снимка подтверждены.

PASS
