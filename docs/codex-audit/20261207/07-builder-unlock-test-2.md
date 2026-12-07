**Что сделано**

В единственном найденном файле [plugin.test.js](/root/workspaces/tools/opencode-plugins/todo-gate/plugin.test.js:157) целевой кейс теперь использует статус `in_progress`. `index.js` и другие кейсы не затрагивал.

**Проверки**

- `node --test 2>&1 | grep -E 'ℹ (pass|fail)'`: `ℹ pass 26`, `ℹ fail 0`
- `bin/todo-gate-test | tail -1`: `todo-gate-test: 8/8 ok`

**Итог: реализовано.**

**Дальнейшие шаги**

- Дальнейших действий не требуется.
- Выбор владельца не требуется.
