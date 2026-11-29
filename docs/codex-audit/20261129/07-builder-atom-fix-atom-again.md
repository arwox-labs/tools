В [codex-atom](/root/workspaces/tools/bin/codex-atom) заменил `--trust` на `--ignore-user-config`. Lock-код сохранён.

Проверки прошли: `bash -n` → 0, `--trust` → 0 совпадений, `ignore-user-config` → 1, строк с `lock` → 12.

Тестовый запуск завершился с кодом 29: Codex сообщил `Read-only file system` при инициализации app-server. `ok.txt` содержит `OK`, но файл уже существовал до запуска, поэтому результат задания этим запуском не подтверждён. Исправлена только `bin/codex-atom`.
