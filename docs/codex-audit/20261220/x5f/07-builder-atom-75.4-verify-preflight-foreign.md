Атом 75.4 реализован в [bin/setup-b24.php](/root/workspaces/projects/.worktrees/opencode/x5f-verify/bin/setup-b24.php:565). `--demo-install` запускает проверку NEW в режиме только чтения до записи. Финальная проверка получает `$legacy` и `$flags['demo-install']` и допускает сторонние поля и стадии.

- `php -l` → `No syntax errors detected in bin/setup-b24.php`.
- `grep -n 'allowForeign'` подтвердил PHPDoc, сигнатуру и оба условия пропуска. Финальный вызов проверен отдельно на строке 1053, поскольку он передаёт флаг позиционно.
- `git diff --check` прошёл без вывода. Все 11 участков diff относятся к `kintSetupVerify` и указанным строкам блока `try`. Изменён 1 файл.

PASS
