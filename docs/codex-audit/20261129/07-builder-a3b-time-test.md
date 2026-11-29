Изменил только три проверки в [tests/test_demo.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_demo.php:1016), как указано.

Проверки:

- `php -l tests/test_demo.php` → `No syntax errors detected in tests/test_demo.php`
- `php tests/test_demo.php 2>&1 | tail -2` → `FAILURES:`
  `  - status line shows data freshness time`
- `wc -l tests/*.php | tail -1` → `9000 total`
- `bash bin/check.sh 2>&1 | tail -1` → `GATE: FAILED (1 check group(s) red)`

Причина провала: требуемая проверка ищет `Europe/Moscow` внутри `$lastSyncMember`, а эта строка находится в соседней функции `mskTime` в `demo/index.php`. Этот файл менять запрещено. В diff `tests/test_demo.php` только три запрошенные замены; также в рабочем дереве остаются прежние изменения `demo/index.php` и `demo/lib.php`, я их не трогал.
