Открыт [PR #627](https://github.com/arwoxbx24/kint-b24/pull/627) из `codex/80-stage567-batch` в `main`. PR остаётся открытым. CI прошёл на head `baf54b5aac09332a35ba54f4f89202c22997cd2e`. В diff 1 файл и 60 изменённых строк при лимите 80. `php -l` прошёл, SHA-256 файлов совпали.

## Снимок ревью

`gh pr view 627 --json number,state,headRefOid,baseRefOid,url,body`

```json
{"baseRefOid":"0e3fe2bebf8bccf6f65520176342341cea77b999","body":"- 80.71 Routes existing deal product rows through ProductRowReader.\n- 80.72 Records the PDF as attached after Bitrix24 returns a positive comment ID.\n- 80.73 Skips PDFs already recorded as attached and clears pending attachment state after processing.\n- 80.74 Omits stage updates for unknown booking statuses and retains the stage fallback when creating a deal.\n\n1 file; php -l clean; tests untouched\n","headRefOid":"baf54b5aac09332a35ba54f4f89202c22997cd2e","number":627,"state":"OPEN","url":"https://github.com/arwoxbx24/kint-b24/pull/627"}
```

Сравнение GitHub по SHA

```json
{"files":[{"additions":34,"changes":60,"deletions":26,"filename":"src/SyncEngine.php","status":"modified"}]}
```

`gh pr checks 627`

```text
test	pass	23s	https://github.com/arwoxbx24/kint-b24/actions/runs/50813615604/job/156817811283	
```

SHA-256 удалённого файла на head SHA и локального файла совпадают.

```text
5b404d34a8d940849bc82d21f3f6b9b82f8661d7e2185dae193a70e5f31fdd5e  -
5b404d34a8d940849bc82d21f3f6b9b82f8661d7e2185dae193a70e5f31fdd5e  /tmp/opencode/kint-b24-lego/src/SyncEngine.php
```

`gh pr diff 627`

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index a6163e3..fb8d495 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -2122,7 +2122,7 @@ protected function processBooking(
             $fields['STAGE_ID'] ??= 'NEW';
         }
         $this->bookingStatusProjectionFailed = false;
-        $fields = $this->withKintStatusStage($fields, $kintId, $statusForStage);
+        $fields = $this->withKintStatusStage($fields, $kintId, $statusForStage, creatingDeal: $dealId === null);
         $desiredStage = $fields['STAGE_ID'] ?? null;
         $stateKey = "deal-fields:$kintId";
         $dealFieldState = $this->dealFieldState();
@@ -2734,11 +2734,8 @@ private function syncDealProductRows(int $dealId, array $rows, string $kintBooki
         try {
             $existing = $this->readWithTelemetry(
                 'deal_state', 'crm.deal.productrows.get', 'deal', (string)$dealId,
-                fn () => $this->b24->call('crm.deal.productrows.get', ['id' => $dealId]),
+                fn () => (new ProductRowReader($this->b24))->read($dealId),
             );
-            if (!is_array($existing) || !array_is_list($existing)) {
-                throw new \RuntimeException('crm.deal.productrows.get returned an invalid row list');
-            }
             if (!$allowReduction && count($existing) > count($rows)) {
                 $this->store->warn("productrows skipped: incomplete booking rows deal[$dealId]");
                 return false;
@@ -2867,6 +2864,19 @@ private function rememberDealEnum(string $field, mixed $result): void
         $this->enumIds[$field] = $ids;
     }
 
+    private static function bookingStatusXmlId(string $status): string
+    {
+        return match ($status) {
+            'В работе' => 'IN_WORK',
+            'Принята' => 'ACCEPTED',
+            'Отменена' => 'CANCELED',
+            'Отказано' => 'DECLINED',
+            'Завершена' => 'COMPLETED',
+            'Снята бронь' => 'BOOKING_CANCELED',
+            default => 'UNKNOWN',
+        };
+    }
+
     private function statusEnumId(string $field, string $value): ?int
     {
         $xmlId = match ($field) {
@@ -2877,15 +2887,7 @@ private function statusEnumId(string $field, string $value): ?int
                 'Оплачено' => 'PAID',
                 default => 'UNKNOWN',
             },
-            'UF_CRM_KINT_KINT_STATUS_ENUM' => match ($value) {
-                'В работе' => 'IN_WORK',
-                'Принята' => 'ACCEPTED',
-                'Отменена' => 'CANCELED',
-                'Отказано' => 'DECLINED',
-                'Завершена' => 'COMPLETED',
-                'Снята бронь' => 'BOOKING_CANCELED',
-                default => 'UNKNOWN',
-            },
+            'UF_CRM_KINT_KINT_STATUS_ENUM' => self::bookingStatusXmlId($value),
             default => null,
         };
         if ($xmlId === null) {
@@ -3093,11 +3095,15 @@ private static function frozenStatusDeferral(string $ref, array $snapshot): ?str
     }
 
     /**
-     * Deal fields with the official GetBookingStatus stage when it decides one.
+     * Project stages from known booking statuses and retain the stage fallback for deal creation.
      * A status failure logs WARN and keeps the incoming stage: it never aborts the tick.
      */
-    public function withKintStatusStage(array $fields, string $kintBookingId, ?array $statuses = null): array
-    {
+    public function withKintStatusStage(
+        array $fields,
+        string $kintBookingId,
+        ?array $statuses = null,
+        bool $creatingDeal = false
+    ): array {
         $shadow = strtolower(trim((string)getenv('SYNC_ROUTE_MODE') ?: 'active')) === 'shadow';
         if (!$shadow && isset($statuses['shadow_snapshot'])) {
             throw new \InvalidArgumentException('shadow_snapshot requires shadow mode');
@@ -3167,7 +3173,7 @@ public function withKintStatusStage(array $fields, string $kintBookingId, ?array
             $this->store->warn("booking[$kintBookingId] status stage skipped: " . $e->getMessage());
             return $fields;
         }
-        if ($stage !== null) {
+        if ($stage !== null && ($creatingDeal || self::bookingStatusXmlId($ticket ?? '') !== 'UNKNOWN')) {
             $fields['STAGE_ID'] = $stage;
         }
         $retry = json_decode($this->store->getState("booking-status-retry:$kintBookingId") ?? '', true);
@@ -5216,7 +5222,9 @@ private function withInvoiceStage(string $kintBookingId, array $fields, float $t
             if ($paymentStatusId !== null) {
                 $fields['UF_CRM_KINT_PAYMENT_STATUS_ENUM'] = $paymentStatusId;
             }
-            $fields['STAGE_ID'] = $stage;
+            if (self::bookingStatusXmlId($status) !== 'UNKNOWN') {
+                $fields['STAGE_ID'] = $stage;
+            }
         }
         return $fields;
     }
@@ -5369,13 +5377,11 @@ private function finishCommentEvent(string $alias, bool $sent, string $reason, ?
         }
         if ($sent) {
             $this->store->saveState($event['stateKey'], 'sent');
-            if (isset($this->pendingPdfState[$alias])) {
+            if ($commentId !== null && $commentId > 0 && isset($this->pendingPdfState[$alias])) {
                 $this->store->saveState($this->pendingPdfState[$alias], 'attached');
-                if ($commentId !== null) {
-                    $this->store->info("invoice-pdf[{$event['kintId']}] attached comment=$commentId");
-                }
-                unset($this->pendingPdfState[$alias]);
+                $this->store->info("invoice-pdf[{$event['kintId']}] attached comment=$commentId");
             }
+            unset($this->pendingPdfState[$alias]);
             $this->logCommentEvent($event['kind'], $event['kintId'], $event['dealId'], 'sent', $reason);
         } else {
             $this->store->saveState($event['stateKey'], 'pending');
@@ -5393,6 +5399,9 @@ private function attachInvoicePdf(array $invoice, int $dealId, float $invoicedTo
             return false;
         }
         $stateKey = "invoice-pdf:$invoiceId:$dealId";
+        if ($this->store->getState($stateKey) === 'attached') {
+            return false;
+        }
 
         $number = FieldMapper::scalar($invoice['НомерСчёта'] ?? $invoice['Номер'] ?? '');
         $comment = FieldMapper::invoiceEventText([
@@ -5405,7 +5414,6 @@ private function attachInvoicePdf(array $invoice, int $dealId, float $invoicedTo
         try {
             if ($this->timelineCommentExists($dealId, $comment)) {
                 $this->store->saveState($commentKey, 'sent');
-                $this->store->saveState($stateKey, 'attached');
                 $this->logCommentEvent('invoice', $invoiceId, $dealId, 'skip_duplicate', 'matching_comment_exists');
                 return false;
             }
@@ -5479,7 +5487,7 @@ private function attachInvoicePdf(array $invoice, int $dealId, float $invoicedTo
                 'ENTITY_TYPE' => 'deal',
                 'COMMENT' => $comment,
             ]]];
-            $this->pendingPdfState["pdf-$invoiceId"] = $stateKey;
+            unset($this->pendingPdfState["pdf-$invoiceId"]);
             $this->store->saveState($commentKey, 'pending');
             $this->pendingCommentEvents["pdf-$invoiceId"] = [
                 'kind' => 'invoice', 'kintId' => $invoiceId, 'dealId' => $dealId,
```

`gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha`

```text
0e3fe2bebf8bccf6f65520176342341cea77b999
```

PASS
