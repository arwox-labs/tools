## Что сделано

Добавлен общий контракт в [\_project_init.py](/root/workspaces/tools/bin/_project_init.py). Checker использует общий лимит и коды status-json verdict в [project-init-check](/root/workspaces/tools/bin/project-init-check). В [project-init-test](/root/workspaces/tools/bin/project-init-test) добавлены проверки лимита и соответствия verdict-кодов.

## Что это значит

Все 4 suites прошли: `project-init-test` — 28/28, `project-init-run-test` — 30/30, `project-init-log-test` — 53/53, `init-flag-test` — 15/15. Проверка incidents вернула `READY`, rc=0. Bash-синтаксис checker и Python-синтаксис модуля проверены отдельно.

Указанная команда `bash -n bin/_project_init.py bin/project-init-check` завершилась с ошибкой на Python-файле: Bash не проверяет синтаксис Python. Существовавшие до этой задачи изменения в `project-init-test` сохранены.

## Итог

**Реализовано.** Изменены только 3 разрешённых файла. Коммит не создавался.

### Дальнейшие шаги

- Следующих действий не требуется; выбор владельца не нужен.
