Атом 75.3.1 реализован. Патч уже был в рабочем дереве при запуске. Я проверил его и оставил как есть. [bin/setup-b24.php](/root/workspaces/projects/.worktrees/opencode/x5f-x5f-main/bin/setup-b24.php:452)

`--demo-install` пропускает существующие стадии, включая `NEW`, сохраняет неожиданные стадии и отключает запись меток. Проверка неожиданных стадий по-прежнему может завершиться ошибкой до атома 75.4.

- `php -l bin/setup-b24.php` → `No syntax errors detected in bin/setup-b24.php`
- `git diff -U0 bin/setup-b24.php | grep '^@@'` → 6 блоков только в PHPDoc, `kintSetupEnsureStages` и 3 указанных местах основного блока.
- `git diff --check` → код 0, вывод пуст.

PASS
