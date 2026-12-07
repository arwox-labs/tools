## Что сделано

Изменены только [todo-gate](/root/workspaces/tools/bin/todo-gate) и [todo-gate-test](/root/workspaces/tools/bin/todo-gate-test). Pending-задачи не блокируют финализатор в `in_progress`; содержательный активный шаг блокирует, а список только из pending блокирует с указанием 1 задачи. Добавлена поддержка чтения JSON из stdin при `TODO_GATE_TODOS_JSON=1`.

## Что это значит

Оба заданных чека прошли:

- `todo-gate-test: 8/8 ok`
- `GATE: pass`, `rc=0`

## Итог

**Реализовано.**

### Дальнейшие шаги

- Дальнейших действий по этому атому не требуется.
- Выбор владельца не нужен.
