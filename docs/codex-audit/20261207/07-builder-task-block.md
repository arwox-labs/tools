### Что сделано

Добавлены `bin/task-block` и `bin/task-block-test`; в `/root/.config/opencode/AGENTS.md` добавлено правило 25. Карточка поддерживает повторный `new`, увеличение `revision`, сохранение полей, добавление критериев и проверку todo через БД или `TODO_GATE_TODOS_JSON`.

### Проверки

```text
bash -n bin/task-block bin/task-block-test
# код возврата 0

bin/task-block-test | tail -1
RESULT: 7 passed, 0 failed

grep -c 'task-block' /root/.config/opencode/AGENTS.md
2

bin/task-block check --session test-none; echo rc=$?
UNBLOCK: task-block new --session test-none --goal "<goal>"
rc=1
```

### Итог

Реализовано. Изменены только 3 указанных файла; `tail-guard`, `todo-gate` и `opencode-plugins/**` не менялись. Git-команды не запускались.

### Дальнейшие шаги

- Дальнейшие действия не требуются; выбор владельца не нужен.
