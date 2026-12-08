## Что сделано

Изменены только [bin/task-block](/root/workspaces/tools/bin/task-block) и [bin/task-block-test](/root/workspaces/tools/bin/task-block-test): добавлены поля владельца и шага, подкоманда `step`, проверка владельца в `check` и отказ при отсутствии карточки.

## Проверки

- `bin/task-block-test 2>&1 | tail -1` → `RESULT: 11 passed, 0 failed`
- `python3 -c "import json;print('ok')"` → `ok`
- `bin/task-block check --session test-session; echo rc=$?` → `TASK-BLOCK: no card test-session`, `rc=1`
- `git diff --check` прошёл.

## Итог

**Реализовано.**

### Дальнейшие шаги

- Патч готов; новых действий от владельца не требуется.
