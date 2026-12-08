## Что сделано

- В [github-clean](/root/workspaces/tools/bin/github-clean) снимок теперь создаётся в `codex/sweeper-snapshot`; существующая локальная ветка переиспользуется, удалённая принудительно обновляется.
- В [github-clean-test](/root/workspaces/tools/bin/github-clean-test) обновлены проверки имени и существующей ветки.

## Проверки

1. `bin/github-clean-test | tail -1` → `github-clean-test: 32/32 ok`
2. `grep -c 'codex/sweeper-snapshot' bin/github-clean` → `2`
3. `bash -n bin/github-clean && echo syntax-ok` → `syntax-ok`

**Итог: реализовано.**

### Дальнейшие шаги

- Дальнейших действий в рамках атома не требуется.
- Выбирать ничего не нужно.
