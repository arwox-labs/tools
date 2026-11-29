Реализованы режимы `--deal=<ID>` и `--all` в [bin/reconcile-kint-b24.php](/root/workspaces/projects/.worktrees/codex/kint-n-rec2/bin/reconcile-kint-b24.php:16). Полный режим фильтрует сделки по `ORIGINATOR_ID=kint`, выводит сводку и возвращает `1`, если есть сделки без контакта или связи компании. Персональные данные в строках отчёта не выводятся. Тесты режимов добавлены в [tests/test_cli.php](/root/workspaces/projects/.worktrees/codex/kint-n-rec2/tests/test_cli.php:191).

Результаты команд:

- `php -l bin/reconcile-kint-b24.php` → `No syntax errors detected in bin/reconcile-kint-b24.php`
- `php tests/test_cli.php` → код `0`; `0 failed`; тесты `--deal` и `--all` прошли.
- `bash bin/check.sh` → `GATE: PASS`
- `wc -l tests/*.php | tail -1` → `8995 total`
