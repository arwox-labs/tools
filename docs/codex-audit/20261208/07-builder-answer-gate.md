## Что сделано

В `tail-guard` добавлена блокировка строк `Проверка:` и `PASSPORT: PASS`, если в дорожной карте есть пункт со статусом `pending` или `in_progress`, либо сессию нельзя определить. Обычный ответ и режим `--complete` не затронуты. Добавлен тест для 4 сценариев.

## Проверки

- `bin/tail-guard-test | tail -1` → `tail-guard-test: 4 passed, 0 failed`
- Открытый пункт → `ANSWER-GATE: todo open a`, `rc=1`
- Все пункты `completed` → `rc=0`

## Итог

**Реализовано.** Изменены [tail-guard](/root/workspaces/tools/bin/tail-guard) и [tail-guard-test](/root/workspaces/tools/bin/tail-guard-test).

### Дальнейшие шаги

- Дополнительных действий не требуется.
- Выбор владельца не требуется.
