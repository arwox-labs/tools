Готово. Период и поиск восстанавливаются из URL; список обновляет параметры адреса, сброс возвращает недельный период. В `tests/test_demo.php` добавлена одна проверка вместо прежней.

Проверки:

- `php -l demo/index.php` → `No syntax errors detected`
- `grep -c 'history.replaceState' demo/index.php` → `1`
- `grep -c 'var weekFrom' demo/index.php` → `1`
- `php tests/test_demo.php 2>&1 | tail -2` → последние строки завершаются `ALL GREEN`
- `wc -l tests/*.php | tail -1` → `9000 total`
- `git diff --check -- demo/index.php tests/test_demo.php` → код `0`

Изменены только `demo/index.php` и `tests/test_demo.php`. Посторонние изменения в рабочем дереве не затрагивал.
