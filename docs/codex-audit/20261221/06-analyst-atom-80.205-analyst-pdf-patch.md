## Atom 80.205 — разбор и patch-ready diff

**Вердикт:** гипотеза подтверждена для узкого подшага 6e: команда, alias и результат уже доступны в `flushBatches()`, поэтому можно связать положительный ID с фактически отправленной командой, проверить наличие `FILES` и сохранять PDF-состояние `pending`, если подтверждение не доказывает прикрепление. Полное закрытие 6e всё ещё зависит от 6b: текущая привязка попытки к PDF не переживает рестарт.

Основа diff — `src/SyncEngine.php` из `298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67`. При чтении checkout был на `main`, но рабочее дерево содержало изменения в `src/SyncEngine.php` и `src/ProductRowWriter.php`; поэтому патч привязан к commit-файлу, а не к грязному рабочему дереву.

### Якоря и основание статусов

- `80.78:68–73` задаёт контракты 6a–6f. В частности, 6e требует подтверждения команды с `FILES` и положительным ID; 6f зависит от 6b–6e.
- `80.192:59–71, 87–89` классифицирует 6e как частично исполнимый, но зависимый от устойчивой привязки 6b.
- `src/SyncEngine.php` на `298d4e3`:
  - `5449–5467`: `finishCommentEvent()` отмечает PDF как `attached` при положительном ID и наличии in-memory `pendingPdfState`; при ошибке сохраняет только состояние события комментария.
  - `5539–5550`: команда с `FILES` и PDF-state связываются с одним alias в памяти.
  - `6274–6276`: подтверждённому alias передаются команда и ID результата.
  - `6286–6292`: при неуспехе PDF-state снимается из памяти; устойчивое состояние попытки не записывается.
  - `6333–6341`: alias комментария успешен только при положительном созданном ID.
- `src/CrmLookup.php:27–39` и `bin/probe.php:260–303` по `80.192:39–44` не дают доказанного контракта идентичности вложения — это блокирует 6a, 6c и 6d.

### Предлагаемый diff

Файл: `src/SyncEngine.php`  
Подсчёт: **16 добавленных + 6 удалённых = 22 изменённые строки**; 1 файл, предел 80 соблюдён.

```diff
diff --git a/src/SyncEngine.php b/src/SyncEngine.php
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -5449,20 +5449,27 @@
-    private function finishCommentEvent(string $alias, bool $sent, string $reason, ?int $commentId = null): void
+    private function finishCommentEvent(string $alias, bool $sent, string $reason, ?int $commentId = null, bool $hasPdfAttachment = false): void
     {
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
@@ -6274,3 +6281,6 @@
                 if ($method === 'crm.timeline.comment.add') {
-                    $this->finishCommentEvent($alias, true, 'batch_result_success', $this->timelineCommentId($outcome));
+                    $fields = $command['params']['fields'] ?? [];
+                    $files = is_array($fields) ? ($fields['FILES'] ?? null) : null;
+                    $hasPdfAttachment = is_array($files) && $files !== [];
+                    $this->finishCommentEvent($alias, true, 'batch_result_success', $this->timelineCommentId($outcome), $hasPdfAttachment);
                 }
```

### Поведение и reviewer checks

Патч сохраняет прежнее завершение события комментария и прежнее условие, что `attached` требует положительного ID. Дополнительно `attached` ставится только при подтверждённом alias команды с непустым массивом `FILES`. Если PDF-state привязан, но ID или `FILES` не подтверждены, либо alias завершился ошибкой/не найден, PDF-state сохраняется как `pending`.

При ревью проверить: точный alias/result pair; положительный ID; непустой `FILES`; сохранение pending для отсутствующего alias, item error и результата без ID; поведение текстового fallback. Перезапуск между отправкой и ACK нельзя считать восстановленным этим diff: устойчивая идентичность попытки остаётся зависимостью 6b. Тесты не запускались.

### Заблокированные атомы

- **6a — заблокирован:** нет доказанного контракта метаданных, связывающего конкретный PDF со счётом, порталом, сделкой и комментарием.
- **6b — заблокирован:** нужна устойчивая привязка операции и попыток; текущая связь хранится в памяти и требует контракта идентичности 6a.
- **6c — заблокирован:** ограниченное чтение метаданных зависит от полей и полноты выборки, которые должен определить 6a.
- **6d — заблокирован:** `confirmed / absent / unknown` нельзя безопасно вычислить без контракта доказательств и полноты из 6a/6c.
- **6f — заблокирован:** восстановление и повтор требуют устойчивого состояния 6b и различения исходов 6c/6d; автоматический retry до этого может создать дубликат.

**Итог проверок:** якоря указаны; diff точный относительно `298d4e3`; подсчёт и ограничение файла соблюдены; заблокированные зависимости перечислены. Полный критерий 6e остаётся незакрытым до 6b.

PASS
