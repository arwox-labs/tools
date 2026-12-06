KINT не затронут. Атом **b6** реализован в [bin/setup-b24.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php) и проверен в [tests/test_setup.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_setup.php).

Обычный запуск перед успешным выходом перечитывает схему той же проверкой, что и `--verify`. Она сверяет поля по сущности и UF-коду, типы и свойства, полный порядок вариантов трёх enum-полей и стадии выбранной категории, включая `WON`, `LOSE` и обе стадии контроля оплаты. Расхождение выводится одной строкой с именем объекта. Код `0` означает совпадение, `1` — расхождение или отказ записи, `2` — ошибку чтения или авторизации. `--dry-run` по-прежнему выводит план без записи.

✅ Полный гейт прошёл. В офлайн-тестах отдельно проверены `false` при создании поля, пропажа поля после подтверждённой записи и ошибка чтения второй страницы стадий. Live-вызовов B24 и KINT не было.

Доказательства

- `php -l bin/setup-b24.php` → `No syntax errors detected in bin/setup-b24.php`
- `grep -nE 'return 2|exit\(2\)' bin/setup-b24.php` → `58:            exit(2);` и `605:    exit(2);`
- `bash bin/check.sh` → `OK   test suite size 8998 lines (budget 9000)` и `GATE: PASS`
