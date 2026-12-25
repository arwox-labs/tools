PASS

Атом 80.262. Ветка `codex/80.5bc-status-owner2` создана, `src/SyncEngine.php` опубликован через GitHub API, открыт [PR #639](https://github.com/arwoxbx24/kint-b24/pull/639).

- Base `main` совпал с локальным HEAD — `2a2c3d584e3792c9d5dd44d78abb568f971f1544`.
- PR head — `768645f1d880aa63650cfb14ed82427a6c34cac1`.
- Локальный и удалённый diff содержат 1 файл, +4/−12, всего 16 строк при лимите 80.
- SHA-256 локального и опубликованного файла совпал — `4fb4c6e8e9ee3cb5f8f610e94f88045d3ee1d86edddfa7d1a0c5d7ba06533b22`.
- `gh pr checks 639 --watch --interval 10` завершился с кодом `0`. `test` прошёл за 29 с. `head_sha` совпал с PR head.

```json
[
  {
    "name": "test",
    "head_sha": "768645f1d880aa63650cfb14ed82427a6c34cac1",
    "status": "completed",
    "conclusion": "success",
    "id": 156910116457,
    "html_url": "https://github.com/arwoxbx24/kint-b24/actions/runs/50840216907/job/156910116457"
  }
]
```

<details>
<summary>Вывод gh pr diff 639</summary>

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index b51f618..77cf033 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -3242,8 +3242,8 @@ public function withKintStatusStage(
             unset($this->bookingStatusCache[$kintBookingId]);
             return $fields;
         }
-        $fields = $this->applyStatusEnums($fields, (string)$ticket, $invoiced ?? 0.0, $paidTotal ?? null);
-        if (!isset($this->enumIds['UF_CRM_KINT_KINT_STATUS_ENUM'], $this->enumIds['UF_CRM_KINT_PAYMENT_STATUS_ENUM'])) {
+        $fields = $this->applyStatusEnums($fields, (string)$ticket);
+        if (!isset($this->enumIds['UF_CRM_KINT_KINT_STATUS_ENUM'])) {
             $this->bookingStatusProjectionFailed = true;
             $this->recordStatusRetry($kintBookingId, 'status_dictionary_unavailable', (string)$ticket);
             unset($this->bookingStatusCache[$kintBookingId]);
@@ -3350,10 +3350,10 @@ private function readBookingStatusRows(array $requested): array
     }

     /**
-     * List-type status fields from the values already read by withKintStatusStage().
+     * Preserve the stage and apply the booking status enum from withKintStatusStage().
      * Never aborts the caller: an enum lookup failure only logs a warning.
      */
-    private function applyStatusEnums(array $fields, string $status, float $invoiced, ?float $paid): array
+    private function applyStatusEnums(array $fields, string $status): array
     {
         try {
             $statusId = $this->statusEnumId('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
@@ -3365,14 +3365,6 @@ private function applyStatusEnums(array $fields, string $status, float $invoiced
                 $statusFields['UF_CRM_KINT_KINT_STATUS_ENUM'] = $statusId;
             }
             $fields = array_replace($fields, $statusFields);
-
-            $paymentId = $this->statusEnumId(
-                'UF_CRM_KINT_PAYMENT_STATUS_ENUM',
-                FieldMapper::paymentStatus(['Выставлено' => $invoiced, 'Оплачено' => $paid])
-            );
-            if ($paymentId !== null) {
-                $fields['UF_CRM_KINT_PAYMENT_STATUS_ENUM'] = $paymentId;
-            }
         } catch (\Throwable $e) {
             $this->store->warn("booking status enums skipped: " . $e->getMessage());
         }
```

</details>

PR содержит атомы 5b и 5c. Зависимость доставки от 5a зафиксирована в описании PR. [Артефакт 80.261](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.261-builder-5bc.md)
