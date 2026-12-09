## Что сделано

В [project-init-check](/root/workspaces/tools/bin/project-init-check) перенёс `return` за цикл: JSON-ветка теперь проверяет покрытие после сбора всех ссылок. В [project-init-test](/root/workspaces/tools/bin/project-init-test) добавил проверки одинаковых вердиктов для полного и неполного покрытия.

Для fixture со ссылками `§1` и `§2`: до исправления JSON мог вернуть `CONFLICT`, тогда как текстовая ветка возвращала `OK`; после исправления обе ветки учитывают все ссылки. Новые проверки подтверждают `READY` для ссылок `§1`, `§2`, `§3` и `CONFLICT index_missing_rules`, если ссылка на правило из индекса отсутствует.

## Проверки

- `bash -n bin/project-init-check` — код `0`.
- `bin/project-init-test` — 36 passed, 0 failed.
- `bin/project-init-run-test` — 32 passed, 0 failed.
- `bin/init-flag-test` — 15/15 ok.
- `bin/project-init-log-test` — 53 passed, 0 failed.

## Итог

**Реализовано.** Изменены только 2 разрешённых файла.

### Дальнейшие шаги

- Дальнейших действий с моей стороны нет.
- Выбор владельца не требуется.
