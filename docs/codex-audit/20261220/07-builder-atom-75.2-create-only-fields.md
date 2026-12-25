Атом 75.2 реализован в [bin/setup-b24.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:197). KINT не затронут.

При `--demo-install` настройка полей сделок, контактов и компаний создаёт только недостающие управляемые поля. Существующие поля пропускаются, включая поля с `FILL = 'never'`.

- `php -l bin/setup-b24.php` → `No syntax errors detected in bin/setup-b24.php`
- `grep` подтвердил 4 упоминания `createOnly` в заданных местах и передачу флага во всех 3 вызовах.
- `git diff --check` завершился без вывода. Diff ограничен функцией и 3 вызовами.

PASS
