Готово в пределах `demo/index.php` и `tests/test_demo.php`. `rowmeta` возвращает нормализованный телефон контрагента или физлица, кэширует его и переносит ошибки без срыва ответа. Серверный список не фильтруется по телефону. Чекбокс по умолчанию выключен, фильтрует строки после `rowmeta` и сохраняет состояние в `localStorage`.

Проверки:

```text
$ php -l demo/index.php
No syntax errors detected in demo/index.php

$ php tests/test_demo.php
=== Results: 497 passed, 0 failed, 33 skipped ===
ALL GREEN

$ wc -l tests/*.php | tail -1
  8999 total

$ bash bin/check.sh
GATE: PASS
```

33 пропуска в тесте — проверки, которым нужен недоступный в этом запуске живой KINT. Git и bd-команды не запускал.
