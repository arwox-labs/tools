## Что сделано

Изменены только [delegation-audit](/root/workspaces/tools/bin/delegation-audit) и [delegation-audit-test](/root/workspaces/tools/bin/delegation-audit-test). Записи по 6 заданным шаблонам путей исключаются из `write` и учитываются в `docs`. Добавлены проверки: паспорт не увеличивает `write`, файл `src/x.js` увеличивает.

## Проверки

- `bin/delegation-audit --session "$OPENCODE_SESSION_ID"` → `write=0 docs=28`, код `0`.
- `bin/delegation-audit-test` → `10/10 ok`, код `0`.
- `bin/delegation-gate` → `GATE: pass`, код `0`.

## Итог

**Реализовано.** Пороги и прочие метрики не менялись; коммит не выполнялся.

### Дальнейшие шаги

- Дальнейших действий не требуется.
- Выбор владельца не требуется.
