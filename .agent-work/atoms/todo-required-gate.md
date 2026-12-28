# todo-required-fix
id: 108.1
Задача: 108.1

Goal: Исправить todo-required: выключатель действует всегда, отказы только в strict.

## Files
- `bin/todo-required-test` (edit)
- `opencode-plugins/todo-required/index.js` (edit)

## Contract
Дефект 12:11–12:17: `todo-required` в `config/mandatory-gates` давал reject в warn (94 отказа в `state/gates.log`); `dropped_item` отклонялся всегда; выключатель не проверялся для `todowrite`. Теперь выключатель `state/todo-required.off` проверяется первым для всех инструментов; DENY только при `GATES_MODE=strict`; `no_progress` всегда WARN.

## Checks
1. `bash bin/todo-required-test` PASS (41/0).
2. `node --check opencode-plugins/todo-required/index.js` код 0.
3. warn + mandatory-gates без DENY.

Forbidden: чужие файлы, новые скрипты, секреты.

Failure: тест FAIL или warn даёт DENY.

## Roadmap
- [ ] Закоммитить 2 файла
- [ ] Проверить push
