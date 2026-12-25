Атом 80.292 опубликован через GitHub API. [PR #647](https://github.com/arwoxbx24/kint-b24/pull/647) открыт и ожидает слияния.

- **Base `main`** `59ffea95d2862acd6883282dfefd8335878cec58` совпал с локальным `HEAD` перед публикацией.
- **Head `codex/80.5bc-status-owner3`** `a02b4bc16da49b9aeb950e40e5ba795b60d4a416`.
- **Diff** `src/SyncEngine.php`, 1 файл, +4/−12, всего 16 строк из 80 допустимых. `git diff --check HEAD` завершился с кодом `0`. Diff PR совпал с локальным после нормализации заголовков блоков.
- **SHA-256 файла** `1aaaa749fd083874d705623876fb87d26afba7e3d3343139996e3bb9d172d32b` совпал локально и в GitHub. Git blob `74490f9de06144a3e5cacb26dbe63ccfbac3a42b` → `97b60ccb70daedf2abff63adab48a455fe30f01e`.
- **CI** `gh pr checks 647 --watch --interval 10` завершился с кодом `0`. Проверка `test` прошла за 29 с. `head_sha` совпал с head PR. [Результат GitHub Actions](https://github.com/arwoxbx24/kint-b24/actions/runs/50857801844/job/156971280218)

**Check-runs JSON**

```json
[
  {
    "conclusion": "success",
    "head_sha": "a02b4bc16da49b9aeb950e40e5ba795b60d4a416",
    "html_url": "https://github.com/arwoxbx24/kint-b24/actions/runs/50857801844/job/156971280218",
    "id": 156971280218,
    "name": "test",
    "status": "completed"
  }
]
```

**`gh pr diff 647`**

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
index 74490f9..97b60cc 100644
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -3244,8 +3244,8 @@ public function withKintStatusStage(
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
@@ -3352,10 +3352,10 @@ private function readBookingStatusRows(array $requested): array
     }

     /**
-     * List-type status fields from the values already read by withKintStatusStage().
+     * Preserve the projected stage and apply the booking status enum.
      * Never aborts the caller: an enum lookup failure only logs a warning.
      */
-    private function applyStatusEnums(array $fields, string $status, float $invoiced, ?float $paid): array
+    private function applyStatusEnums(array $fields, string $status): array
     {
         try {
             $statusId = $this->statusEnumId('UF_CRM_KINT_KINT_STATUS_ENUM', $status);
@@ -3367,14 +3367,6 @@ private function applyStatusEnums(array $fields, string $status, float $invoiced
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

PASS
