## Что сделано

Атом 80.467 реализован. Все 7 методов перенесены в [BulkDealReplay.php](/tmp/opencode/batch2/g10/src/BulkDealReplay.php:9). Каждый [SyncEngine](/tmp/opencode/batch2/g10/src/SyncEngine.php:182) создаёт 1 экземпляр модуля и передаёт ему текущие зависимости и операции над очередью. Перед правкой сохранён [SyncEngine.before.php](/tmp/opencode/batch2/g10/SyncEngine.before.php).

Строка 10 решения архитектора 80.462. [Источник](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.462-designer-g2-ruling.md:31)

> `| 10 | src/BulkDealReplay.php | 7 |` От `prepareBulkDealUpdate` 994 до `verifyOutboxBooking` 1409. Брать `SyncEngine::drainOutbox` 1212. Сохранить `array &$verifiedRefs`, ключи outbox и проверку перед повторной отправкой.

Исходные якоря сверены в снимке — `prepareBulkDealUpdate` 994, `sendBulkDealUpdates` 1096, `retryGuestDealWrite` 1168, `crmRecordAbsent` 1182, `isTargetedNotFound` 1199, `drainOutbox` 1212, `verifyOutboxBooking` 1409. В `tests/` найдено 0 обращений к этим методам через `ReflectionMethod`. Все 7 совпадений по `drainOutbox` относятся к `Store`, например `$batchErrStore->drainOutbox()`. [Пример](/tmp/opencode/batch2/g10/tests/test_sync.php:1883)

## Что это значит

Ключи outbox, ссылка `array &$verifiedRefs` и проверка брони перед повторной отправкой сохранены. Изменены 2 исходных файла. Контрольная сумма остальных файлов в `src/` совпала. Тесты не запускались, вызовов KINT и изменений Git не было.

## Итог

Движок сокращён на 379 строк. Новый класс занимает 487 строк при лимите 800.

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
$ php -l src/BulkDealReplay.php
No syntax errors detected in src/BulkDealReplay.php
$ wc -l src/SyncEngine.php src/BulkDealReplay.php
  4220 src/SyncEngine.php
   487 src/BulkDealReplay.php
  4707 total
$ git diff --no-index --numstat SyncEngine.before.php src/SyncEngine.php
63	442	SyncEngine.before.php => src/SyncEngine.php
```

PASS
