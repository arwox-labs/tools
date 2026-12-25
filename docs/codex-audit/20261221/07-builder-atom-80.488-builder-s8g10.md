### Что сделано

Атом 80.488 реализован. Все 7 методов перенесены в [BulkDealReplay.php](/tmp/opencode/pack3/g10/src/BulkDealReplay.php). Каждый [SyncEngine](/tmp/opencode/pack3/g10/src/SyncEngine.php:204) создаёт 1 экземпляр `BulkDealReplay` и передаёт ему общие очереди по ссылке. `isTargetedNotFound` стал методом экземпляра. Сверка тел подтвердила, что изменения ограничены привязкой зависимостей и видимостью методов.

> | 10 | `src/BulkDealReplay.php` | 7 | От `prepareBulkDealUpdate` 994 до `verifyOutboxBooking` 1409. Брать `SyncEngine::drainOutbox` 1212. Сохранить `array &$verifiedRefs`, ключи outbox и проверку перед повторной отправкой. |

[Решение 80.462, строка 10](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.462-designer-g2-ruling.md:31)

Свежие якоря в [SyncEngine.before.php](/tmp/opencode/pack3/g10/SyncEngine.before.php:1016) → [BulkDealReplay.php](/tmp/opencode/pack3/g10/src/BulkDealReplay.php:88)

| Метод | До → после |
|---|---:|
| `prepareBulkDealUpdate` | 1016 → 88 |
| `sendBulkDealUpdates` | 1118 → 190 |
| `retryGuestDealWrite` | 1190 → 262 |
| `crmRecordAbsent` | 1204 → 276 |
| `isTargetedNotFound` | 1221 → 293 |
| `drainOutbox` | 1234 → 306 |
| `verifyOutboxBooking` | 1431 → 503 |

### Что это значит

Поиск по `tests/` дал 0 обращений через `ReflectionMethod` к 7 перенесённым методам. Все 7 совпадений по `drainOutbox` относятся к `Store::drainOutbox`, например `$batchErrStore->drainOutbox()`. Делегаты для рефлексии не потребовались. [tests/test_sync.php](/tmp/opencode/pack3/g10/tests/test_sync.php:1883)

### Итог

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
$ php -l src/BulkDealReplay.php
No syntax errors detected in src/BulkDealReplay.php
$ wc -l src/SyncEngine.php src/BulkDealReplay.php
  3614 src/SyncEngine.php
   515 src/BulkDealReplay.php
  4129 total
$ git diff --no-index --numstat SyncEngine.before.php src/SyncEngine.php
46	442	SyncEngine.before.php => src/SyncEngine.php
```

Движок сократился на 396 строк. Новый класс укладывается в лимит 800 строк. Сверка контрольных сумм подтвердила изменения только в 2 исходных файлах. Исходная копия сохранена. Тесты не запускались, вызовов KINT и изменений Git не было.

PASS
