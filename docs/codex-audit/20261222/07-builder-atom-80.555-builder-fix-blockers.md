Атом 80.555 реализован. [SyncEngine](/tmp/opencode/gapv/src/SyncEngine.php:460) передаёт 5 связанных замыканий. В [BookingSyncFlow](/tmp/opencode/gapv/src/BookingSyncFlow.php:87) выделены `resolveBooking` и `settleBooking`, удалены прямые зависимости от `PaymentSync` и `BatchReconciliation`. По сверке патча сохранены порядок поиска, тексты исключений, блокировки, подтверждение пакетных записей и ключи результата.

Исходные версии сохранены в `.agent-work` — [SyncEngine.before2.php](/tmp/opencode/gapv/.agent-work/SyncEngine.before2.php) и [BookingSyncFlow.before2.php](/tmp/opencode/gapv/.agent-work/BookingSyncFlow.before2.php). `.env` не затронут. Выполнены синтаксическая проверка и сверка патча, без запуска синхронизации.

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
$ php -l src/BookingSyncFlow.php
No syntax errors detected in src/BookingSyncFlow.php
$ wc -l src/SyncEngine.php src/BookingSyncFlow.php
 1487 src/SyncEngine.php
  394 src/BookingSyncFlow.php
 1881 total
```

Numstat по `diff -u` с копиями `before2`, подсчёт через `awk`:

```text
5	2	src/SyncEngine.php
93	50	src/BookingSyncFlow.php
```

PASS
