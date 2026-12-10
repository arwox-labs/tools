## Что сделано

Изменены только 3 файла:

- [checks.tsv](/root/.agents/skills/project-init/references/checks.tsv:30): добавлены записи `gitignore-baseline` и `nested-repo`.
- [SKILL.md](/root/.agents/skills/project-init/SKILL.md:89): в `State checks` добавлены 2 пункта с инструментами и результатами.
- [project-init-run](/root/workspaces/tools/bin/project-init-run:15): добавлен вывод `GITIGNORE` сразу после строки `PROJECT-INIT`; advisory результат не меняет verdict или код выхода.

## Что это значит

Реестр и описание проверок обновлены. Runner сообщает вердикт baseline checker или `UNAVAILABLE`, не используя его для принятия решения Project Init.

## Итог

Вердикт: **реализовано**.

- Проверка числа колонок TSV: `0`.
- Совпадений новых идентификаторов в TSV: `2`.
- Запрошенный запуск с `--root` завершился кодом `2` из-за отказа override. По условию выполнил запуск из целевого каталога: `cd /root/workspaces/tools && PROJECT_INIT_ALLOW_OVERRIDE=1 PROJECT_INIT_STATE_ROOT=/tmp/opencode/pi-git /root/workspaces/tools/bin/project-init-run`. Он напечатал `PROJECT-INIT ... verdict=CONFLICT` и `GITIGNORE: MISSING`; код завершения `3` соответствует существующему verdict.

### Дальнейшие шаги

- Дополнительных действий от владельца не требуется.
