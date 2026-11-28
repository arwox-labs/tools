Изменил только [tests/test_demo.php](/root/workspaces/projects/.worktrees/codex/kint-p3/tests/test_demo.php). Повторяющийся список меток пропуска вынесен в одну переменную; добавлена проверка связи полей B24 с карточкой.

- `php -l tests/test_demo.php` → `No syntax errors detected in tests/test_demo.php`.
- `php tests/test_demo.php` → `499 passed, 1 failed, 33 skipped`. Новая проверка упала по всем пунктам: параллельные изменения в `demo/lib.php` и `demo/index.php` ещё не видны в рабочем дереве.
- `wc -l tests/*.php | tail -1` → `8994 total`, бюджет соблюдён.

Проверка запрета `innerHTML` сейчас охватывает весь `demo/index.php`, а не только рендер полей.
