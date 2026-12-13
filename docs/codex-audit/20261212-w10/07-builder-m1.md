Реализовано. Изменён 1 файл. Проверка структуры и дословных выводов тестов завершилась с кодом `0`. [20261212-todo-gate-incident.md](/root/workspaces/projects/docs/decisions/20261212-todo-gate-incident.md)

Путь исключения при сбое чтения проходит через `execute.before` → `gateTool` → `readRecord` → `throw gateError("source_unavailable")`. Какая именно ветка сработала 2026-12-12, по сообщению об ошибке установить нельзя. [index.js](/root/workspaces/tools/opencode-plugins/todo-gate/index.js:33)

```text
## Что произошло
## Причина
## Почему блокировался весь инструментарий
## Что восстановлено
## Prevention
## Открытые вопросы
77 docs/decisions/20261212-todo-gate-incident.md
```

`node --test opencode-plugins/todo-gate/ 2>&1 | tail -5`

```text
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 62.398746
```

`bash bin/todo-gate-test 2>&1 | tail -3`

```text
todo-gate-test: 67 passed, 0 failed
```

PASS
