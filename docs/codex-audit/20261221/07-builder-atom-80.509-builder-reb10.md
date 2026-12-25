Атом 80.509 реализован. Перенёс 7 методов в [BulkDealReplay.php](/tmp/opencode/reb10/src/BulkDealReplay.php:9) и подключил их в [SyncEngine.php](/tmp/opencode/reb10/src/SyncEngine.php:241). Сохранил ключи outbox, `array &$verifiedRefs`, порядок проверки брони перед повторной отправкой и обработку частичного batch через `BatchReconciliation`. Исходник сохранён в [SyncEngine.before.php](/tmp/opencode/reb10/SyncEngine.before.php).

> | **10 → `src/BulkDealReplay.php`**, 7 | `prepareBulkDealUpdate`, `sendBulkDealUpdates`, `retryGuestDealWrite`, `crmRecordAbsent`, `isTargetedNotFound`, `drainOutbox`, `verifyOutboxBooking` | Блок начинается на 994. Перенести `SyncEngine::drainOutbox` с 1212. Оставить ключи outbox, `array &$verifiedRefs`, проверку брони непосредственно перед повторной отправкой и обработку частичного batch через группу 9. |

[Строка 10 плана](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.463-designer-batch-plan.md:22). Эталонный `numstat` из `pack3/g10` — `46	442	/tmp/opencode/pack3/g10/{SyncEngine.before.php => src/SyncEngine.php}`. Новый класс совпадает с эталоном побайтово. В конструкторе 5 замыканий подключены к текущим `ContactSync` и `BatchReconciliation`.

В [tests/test_sync.php](/tmp/opencode/reb10/tests/test_sync.php:717) `ReflectionMethod` обращается к `syncDealProductRows` (717), `attachInvoicePdf` (997), `timelineCommentId` (1017), `processInvoicesForBooking` (1038), `timelineCommentExists` (1692) и `cheapSignature` (3747). Для перенесённых методов делегаты и подавления не потребовались.

```text
No syntax errors detected in src/SyncEngine.php
No syntax errors detected in src/BulkDealReplay.php
  2780 src/SyncEngine.php
   515 src/BulkDealReplay.php
  3295 total
46	442	SyncEngine.before.php => src/SyncEngine.php
```

Движок сократился на 396 строк. Из исходников затронуты только 2 разрешённых PHP-файла. Тесты не запускались, вызовов KINT и изменений Git не было. Экспорт содержит исходный файл на 3176 строк. Метаданные `.git` отсутствуют, поэтому SHA `edad4c4` локально не подтверждён.

PASS
