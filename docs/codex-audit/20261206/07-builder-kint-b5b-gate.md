КИНТ не затронут. Атом b5b прошёл полный гейт.

В [реестр](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/b24-methods.txt:21) добавил ровно четыре метода компании. В [test_sync.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_sync.php:1225) перевёл проверки количества кодов сделки, таблицы типов и значений UF на `FieldCatalog`. Метки assertions сохранены. Семь сценариев синхронизации проходили уже до правки, поэтому заглушки оставил без изменений.

✅ Изменены только два разрешённых файла. Их можно открыть по ссылкам выше.

⚪ Результаты проверяет агент, поскольку команды выполняются в рабочей копии. Доказательства:

- `php bin/registry-check.php` → `registry drift: 0`
- `php tests/test_sync.php` → `=== Results: 411 passed, 0 failed ===`
- `bash bin/check.sh` → `GATE: PASS`
- `rg --files tests -g 'test_*.php' | wc -l` → `8`. Гейт подтвердил `test suite size 8937 lines (budget 9000)`.
