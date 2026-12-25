### Что сделано

Применил патч 6e в [src/SyncEngine.php](/tmp/opencode/kint-main-419/src/SyncEngine.php:4529). Перед правкой сохранил [SyncEngine.before.php](/tmp/opencode/kint-main-419/SyncEngine.before.php) и сверил его с исходником через `cmp`.

Исходные якоря в снимке:

```text
52:    private array $pendingPdfState = [];
4500:    private function logCommentEvent(string $kind, string $kintId, int $dealId, string $action, string $reason): void
4529:    private function finishCommentEvent(string $alias, bool $sent, string $reason, ?int $commentId = null): void
5057:                    $this->finishCommentEvent($alias, true, 'batch_result_success', $this->timelineCommentId($outcome));
5073:                $this->finishCommentEvent($alias, false, $noId ? 'add_without_id' : 'batch_transport_or_item_error');
```

### Что это значит

PDF получает `attached`, только если команда с тем же alias содержит непустой массив `FILES`, а результат содержит положительный ID комментария. При ошибке или отсутствии подтверждения вложения связанное состояние PDF сохраняется как `pending`. Восстановление связи с PDF после перезапуска остаётся в объёме 6b.

### Итог

Изменены 34 строки в 1 исходном файле. Сравнение списка файлов до и после показало только изменение `src/SyncEngine.php` и создание разрешённого снимка. Тесты, вызовы KINT и мутации Git не выполнялись.

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php

$ wc -l SyncEngine.before.php src/SyncEngine.php
  5175 SyncEngine.before.php
  5197 src/SyncEngine.php
 10372 total

$ git diff --no-index --numstat SyncEngine.before.php src/SyncEngine.php
28	6	SyncEngine.before.php => src/SyncEngine.php
```

Полный вывод `git diff --no-index -- SyncEngine.before.php src/SyncEngine.php`:

```diff
diff --git a/SyncEngine.before.php b/src/SyncEngine.php
index afa6bd2..c3aebaf 100644
--- a/SyncEngine.before.php
+++ b/src/SyncEngine.php
@@ -4526,22 +4526,35 @@ class SyncEngine
         return $id > 0 && (string)$id === $digits ? $id : null;
     }
 
-    private function finishCommentEvent(string $alias, bool $sent, string $reason, ?int $commentId = null): void
-    {
+    private function finishCommentEvent(
+        string $alias,
+        bool $sent,
+        string $reason,
+        ?int $commentId = null,
+        bool $hasPdfAttachment = false
+    ): void {
         $event = $this->pendingCommentEvents[$alias] ?? null;
         if (!is_array($event)) {
             return;
         }
         if ($sent) {
             $this->store->saveState($event['stateKey'], 'sent');
-            if ($commentId !== null && $commentId > 0 && isset($this->pendingPdfState[$alias])) {
-                $this->store->saveState($this->pendingPdfState[$alias], 'attached');
-                $this->store->info("invoice-pdf[{$event['kintId']}] attached comment=$commentId");
+            if (isset($this->pendingPdfState[$alias])) {
+                $pdfState = $commentId !== null && $commentId > 0 && $hasPdfAttachment
+                    ? 'attached'
+                    : 'pending';
+                $this->store->saveState($this->pendingPdfState[$alias], $pdfState);
+                if ($pdfState === 'attached') {
+                    $this->store->info("invoice-pdf[{$event['kintId']}] attached comment=$commentId");
+                }
             }
             unset($this->pendingPdfState[$alias]);
             $this->logCommentEvent($event['kind'], $event['kintId'], $event['dealId'], 'sent', $reason);
         } else {
             $this->store->saveState($event['stateKey'], 'pending');
+            if (isset($this->pendingPdfState[$alias])) {
+                $this->store->saveState($this->pendingPdfState[$alias], 'pending');
+            }
             $this->logCommentEvent($event['kind'], $event['kintId'], $event['dealId'], 'retry', $reason);
         }
         unset($this->pendingCommentEvents[$alias]);
@@ -5054,7 +5067,16 @@ class SyncEngine
                     $this->store->saveState($contactCompanyState['key'], $contactCompanyState['hash']);
                 }
                 if ($method === 'crm.timeline.comment.add') {
-                    $this->finishCommentEvent($alias, true, 'batch_result_success', $this->timelineCommentId($outcome));
+                    $fields = $command['params']['fields'] ?? [];
+                    $files = is_array($fields) ? ($fields['FILES'] ?? null) : null;
+                    $hasPdfAttachment = is_array($files) && $files !== [];
+                    $this->finishCommentEvent(
+                        $alias,
+                        true,
+                        'batch_result_success',
+                        $this->timelineCommentId($outcome),
+                        $hasPdfAttachment
+                    );
                 }
                 continue;
             }
```

PASS
