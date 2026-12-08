### Что сделано

Изменены только [tail-guard](/root/workspaces/tools/bin/tail-guard) и [tail-guard-test](/root/workspaces/tools/bin/tail-guard-test). Список задач теперь читается в порядке `TODO_GATE_TODOS_JSON` → `/tmp/opencode/todo/<session>.json` → БД. Если файл отсутствует или повреждён, проверка продолжает чтение из БД.

### Что это значит

Открытый пункт из файла состояния по-прежнему блокирует приёмку. Все `completed` пропускают её. Сообщения `ANSWER-GATE` сохранены.

### Итог

**Реализовано.** Все запрошенные проверки пройдены:

- `bin/tail-guard-test | tail -1` → `tail-guard-test: 6 passed, 0 failed`
- `bin/tail-guard-test | grep -c fail` → `1`
- `grep -c '/tmp/opencode/todo' bin/tail-guard` → `1`

### Дальнейшие шаги

- Следующих действий с моей стороны нет.
- Выбор владельца не требуется.
