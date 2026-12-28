# todo-parallel-control
id: 106.4
Задача: 106.4

Goal: Зафиксировать контроль todo-карты и многопоточности: блокировка (new)-файлов, no_progress WARN, подключение todo-required.

## Files
- `.agent-work/atoms/todo-parallel-control.md` (create)
- `bin/codex-role` (edit)
- `bin/codex-role-test` (edit)
- `bin/codex-swarm-test` (edit)
- `bin/todo-required-test` (edit)
- `opencode-plugins/todo-required/index.js` (edit)

## Contract
Правки по замечаниям архитектора Astra (106.1): (new)-файлы в lock codex-role; no_progress только WARN; strict-отказы без активного пункта и за потерю пункта; маркер state/todo-required.off удалён; symlink плагина ~/.config/opencode/plugins/todo-required подключён.

## Checks
1. `bash bin/codex-role-test` — 103 passed, 0 failed.
2. `bash bin/codex-swarm-test` — 94 passed.
3. `bash bin/todo-required-test` — 39 passed, 0 failed; plugin-contract ok 1.

## Forbidden
- чужие файлы, новые скрипты, секреты

## Failure
Коммит не создан или push не подтверждён.

## Roadmap
- [ ] Закоммитить карточку и 5 файлов
- [ ] Проверить remote SHA
