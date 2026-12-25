### Что сделано

В атоме **80.396** перенёс 14 методов обработки счетов, платежей, акцептов и комментариев в [PaymentSync.php](/tmp/opencode/kint-main-395/src/PaymentSync.php). Тела методов совпадают с выгрузкой после нормализации вызовов зависимостей. В [SyncEngine.php](/tmp/opencode/kint-main-395/src/SyncEngine.php:97) сохранены входные методы, `withInvoiceStage`, `withKintStatusStage` и интеграции с `BookingStatusProjection` и `SearchDocSync`.

Ориентиры переноса — группа 1 плана на `298d4e3` и 2 черновика `09-stage8-group1-*.diff`. За основу взята предоставленная выгрузка `82ac3011d65819c962db0725138526e01bcf2d66` с 5973 строками движка. SHA указан в задании, Git-метаданные выгрузки недоступны. Перед правкой сохранён [SyncEngine.before.php](/tmp/opencode/kint-main-395/SyncEngine.before.php).

### Что это значит

```text
No syntax errors detected in src/SyncEngine.php
No syntax errors detected in src/PaymentSync.php
  5298 src/SyncEngine.php
   789 src/PaymentSync.php
  6087 total
36	711	SyncEngine.before.php => src/SyncEngine.php
```

### Итог

Движок сокращён на 675 строк. `PaymentSync.php` укладывается в лимит 800 строк. Из исходников затронуты только 2 разрешённых PHP-файла. Тесты, вызовы КИНТ и операции записи Git не выполнялись.

PASS
