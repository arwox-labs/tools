## Что сделано

Изменены только [project-init-run](/root/workspaces/tools/bin/project-init-run) и [project-init-run-test](/root/workspaces/tools/bin/project-init-run-test).

Runner проверяет разрешение на `--root` и `--state-root`, блокирует symlink escape, сверяет код возврата checker с verdict, учитывает `mtime_ns` и SHA-256 в fingerprint и требует полный proposal вместе с непустым `report.md` для reuse. План scaffold ограничен разрешёнными категориями.

## Что это значит

Добавлены регрессионные проверки для новых условий контракта, включая отказ override без разрешения и checker, который печатает `READY`, но завершается с кодом `5`.

## Итог

Вердикт: **реализовано**.

- `bash -n bin/project-init-run` — код `0`.
- `bin/project-init-run-test` — `20 passed, 0 failed`.
- `PROJECT_INIT_STATE_ROOT=/tmp/x bin/project-init-run --root /tmp` — код `2`.
- `grep -n 'Minimal source files' bin/project-init-run` — совпадений нет.
- Изменены ровно 2 разрешённых файла.

## Дальнейшие шаги

- Дальнейших действий не требуется.
- Выбор владельца не требуется.
