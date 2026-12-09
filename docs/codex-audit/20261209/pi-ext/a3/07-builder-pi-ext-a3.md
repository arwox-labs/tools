### Что сделано

Изменены только [project-init-run](/root/workspaces/tools/bin/project-init-run) и [project-init-run-test](/root/workspaces/tools/bin/project-init-run-test). Runner использует `rc_for(verdict)` и значения лимитов из `_project_init.py`. Добавлены проверки связи лимитов и прежнего rc/сообщения для неизвестного verdict.

### Что это значит

Результаты существующих fixtures сохранены; запрет на изменения checker, логов и init-флагов соблюдён.

### Итог

**Реализовано.**

- `bash -n bin/project-init-run` — rc 0.
- `bin/project-init-run-test 2>&1 | tail -1` — `32 passed, 0 failed`.
- `bin/project-init-test 2>&1 | tail -1` — `34 passed, 0 failed`.
- Инцидентный dry-run: `PASSPORT: PASS`, `rc=0`.

### Дальнейшие шаги

- Изменения готовы к проверке лидом.
- Выбор владельца не требуется.
