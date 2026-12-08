### Что сделано

Изменены только [index.js](/root/workspaces/tools/opencode-plugins/todo-gate/index.js) и [plugin.test.js](/root/workspaces/tools/opencode-plugins/todo-gate/plugin.test.js). Непустой список сохраняется в `/tmp/opencode/todo/<sessionID>.json`; при пустой памяти он восстанавливается. Добавлен экспорт `__resetMemory()` и 3 теста.

### Что это значит

Результаты проверок:

- `plugin.test.js`: `pass 25`, `fail 0`
- `index.test.js`: `pass 11`, `fail 0`
- `grep -c '/tmp/opencode/todo' .../index.js`: `1`

### Итог

**Вердикт: реализовано.**

### Дальнейшие шаги

- Дополнительных действий не требуется.
- Выбор владельца не требуется.
