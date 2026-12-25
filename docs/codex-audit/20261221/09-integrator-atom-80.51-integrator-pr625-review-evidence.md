Атом 80.51 · [PR #625](https://github.com/arwoxbx24/kint-b24/pull/625)

Все запросы к GitHub завершились успешно. Head совпал с заданным SHA, SHA-256 файлов совпали, `baseRefOid` равен текущему SHA удалённой ветки `main`. Повторная проверка после сбора diff подтвердила те же SHA. Локальный объект базового коммита отсутствует. Файлы и PR остались без изменений. КИНТ не затронут.

### 1. `gh pr view 625 --json number,state,headRefOid,baseRefOid,url,body`

```text
{"baseRefOid":"031d2e732d192ea31a2278050d47ae7612887d32","body":"Atom 80.44: processInvoicesForBooking registers pendingInvoiceAttempts only for complete row candidates; partial sends keep existing fields; 1 file changed (36 lines); php -l clean.","headRefOid":"78e45c26215203d3dd7dfae4dd2caaecf1826203","number":625,"state":"OPEN","url":"https://github.com/arwoxbx24/kint-b24/pull/625"}
```

### 2. `gh pr checks 625`

```text
test	pass	29s	https://github.com/arwoxbx24/kint-b24/actions/runs/50772860169/job/156679614850	
```

### 3. Сравнение файлов по базовому и головному SHA

```text
{"files":[{"additions":35,"changes":36,"deletions":1,"filename":"src/SyncEngine.php","status":"modified"}]}
```

### 4. SHA-256 `src/SyncEngine.php`

GitHub, файл по заданному SHA

```text
77af5960ec16573bd9aabfbe832e00c1f445cca76dab6ffc83c1aa9c76fd27d9  -
```

Локальный файл

```text
77af5960ec16573bd9aabfbe832e00c1f445cca76dab6ffc83c1aa9c76fd27d9  /tmp/opencode/kint-b24-lego/src/SyncEngine.php
```

Хеши совпадают.

### 5. `gh pr diff 625`

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index 3988f5b..ef5dd8d 100644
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
+            if ($rows !== [] && count($rows) === count($valid) && $invoicedTotal !== null) {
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

### 6. Локальный объект базового коммита

```text
Local base object 031d2e732d192ea31a2278050d47ae7612887d32 is missing.
```

### 7. `gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha`

```text
031d2e732d192ea31a2278050d47ae7612887d32
```

Текущий SHA удалённой ветки `main` совпадает с `baseRefOid`.

PASS
