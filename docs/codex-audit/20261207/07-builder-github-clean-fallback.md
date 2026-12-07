## Что сделано

- В [github-clean](/root/workspaces/tools/bin/github-clean) добавлен fallback: при ошибке создания ветки снимок коммитится в текущую ветку и отправляется в `origin`. В отчёт добавлены `committed-on-current-branch` и счётчик `fallback`.
- В [github-clean-test](/root/workspaces/tools/bin/github-clean-test) добавлены проверки fallback-сценария. Вход для проверки todo-gate сделан детерминированным, сохранив проверку сообщения `GATE: pass`.

## Что это значит

Репозитории, где ветка снимка уже существует, больше не пропускаются из-за ошибки переключения: изменения сохраняются в текущей ветке. `no-remote` оставлен без изменений.

## Итог

**Реализовано.** Все 3 проверки прошли:

1. `github-clean-test`: `21/21 ok`
2. `grep -c 'committed-on-current-branch\|fallback=' bin/github-clean`: `4`
3. `bash -n bin/github-clean`: `syntax-ok`

Затронуты только 2 разрешённых файла.

### Дальнейшие шаги

- Дальнейших действий не требуется.
- Выбор владельца не требуется.
