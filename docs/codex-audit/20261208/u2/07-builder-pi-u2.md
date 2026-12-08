## Что сделано

Добавлен `project-init-check --status-json <dir>` со строгой проверкой `.agent/project-init.json`, JSON-вердиктом и кодами `READY=0`, `NEEDS=1`, `INVALID=2`, `CONFLICT=3`, `OFF=4`; ошибка проверки возвращает `5`. Legacy-режим сохранён. В тест добавлены 6 status-json случаев, всего проверяются 17 случаев.

## Что это значит

Изменены только [project-init-check](/root/workspaces/tools/bin/project-init-check) и [project-init-test](/root/workspaces/tools/bin/project-init-test). Существующий неотслеживаемый каталог `docs/codex-audit/20261208/u2/` оставлен без изменений.

Проверки: `project-init-test` — 17 passed, 0 failed; `init-flag-test` — 13/13; `bash -n`, проверка наличия `--status-json` и `git diff --check` прошли.

## Итог

**Реализовано.**

### Дальнейшие шаги

- Передать результат лидеру на приёмку.
- Выбор владельца не требуется.
