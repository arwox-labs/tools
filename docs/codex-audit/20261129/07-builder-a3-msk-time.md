Изменил только [demo/index.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/demo/index.php) и [demo/lib.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/demo/lib.php): добавил timestamp кэша, `data_ts` и `server_now`, а время КИНТ и B24 вывожу по Москве с возрастом данных КИНТ.

Проверки не все прошли:

- `php -l demo/index.php && php -l demo/lib.php`:
  ```
  No syntax errors detected in demo/index.php
  No syntax errors detected in demo/lib.php
  ```
- `grep -c "Europe/Moscow\|cacheStamp\|data_ts" demo/index.php demo/lib.php`:
  ```
  demo/index.php:4
  demo/lib.php:1
  ```
- `php tests/test_demo.php 2>&1 | tail -2` вывел:
  ```
    - list payload carries last sync watermark
    - status line shows data freshness time
  ```
  Полный результат: `499 passed, 2 failed, 33 skipped`. Тесты требуют прежние строки интерфейса («Синхронизация не выполнялась» и «Данные на»), несовместимые с заданным новым текстом.
- `bash bin/check.sh 2>&1 | tail -1`:
  ```
  GATE: FAILED (1 check group(s) red)
  ```
  Красная группа — `demo`, из-за этих двух тестовых проверок.

Тесты не менял согласно запрету. `git diff --check` ошибок не вывел.
