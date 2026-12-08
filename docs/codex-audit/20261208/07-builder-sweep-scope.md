## Что сделано

В [github-clean](/root/workspaces/tools/bin/github-clean) добавлен отсев репозиториев по сегментам `.worktrees`, `.tmp`, `.agent-work`, `backup` и `node_modules` до любых git-вызовов. Итог `RESULT:` теперь показывает `skipped=<число>`.

В [github-clean-test](/root/workspaces/tools/bin/github-clean-test) добавлены 2 проверки; существующие проверки сохранены с поправкой на новое поле в конце строки.

## Что это значит

Обход обработал 71 репозиторий и пропустил 51. Режимы clean/ahead/push и ветка снимка не менялись.

## Итог

**Реализовано.**

- `bin/github-clean-test | tail -1` → `31/31 ok`
- `timeout 900 bin/github-clean 2>&1 | tail -1` → `RESULT: repos=71 dirty=14 committed=0 pushed=0 ahead=7 fail=21 fallback=0 skipped=51`
- `bash -n bin/github-clean && echo syntax-ok` → `syntax-ok`

### Дальнейшие шаги

- Изменены только 2 разрешённых файла.
- Расписание cron, автосохранение, секреты и Git не трогались.
- Выбор владельца не требуется.
