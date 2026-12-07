KINT не затрагивал. Изменены только разрешённые файлы: [Store.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/Store.php) и [sync.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/sync.php).

Проверки:

- `php -l src/Store.php && php -l bin/sync.php` → `No syntax errors detected` для обоих файлов.
- `grep -n "countStatesLike" src/Store.php bin/sync.php` → совпадения в обоих файлах.
- `grep -n "create-pending:" bin/sync.php` → 2 совпадения.
- `php tests/test_sync.php` → `=== Results: 420 passed, 0 failed ===` и `ALL GREEN`.
- `bash bin/check.sh` → `GATE: FAILED (1 check group(s) red)`, группа `cli` упала: отдельный запуск `bin/sync.php` завершился ошибкой `Call to undefined method KintB24\Store::countStatesLike()`.

**Вердикт: заблокировано** — общий гейт не прошёл. Изменения в `src/SyncEngine.php` и `tests/test_sync.php` уже присутствовали в рабочем дереве; я их не менял.
