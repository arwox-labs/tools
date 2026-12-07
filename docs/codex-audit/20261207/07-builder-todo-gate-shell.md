**Заблокировано.** `index.js` теперь включает `shell` и `task` в `WORK_TOOLS`; добавлены 4 проверки в `index.test.js`.

- Проверка Node завершилась с ошибкой. Существующий `plugin.test.js` ожидает, что `shell` разрешён без списка, что противоречит требованию. Этот файл не входит в разрешённый перечень, поэтому я его не менял.
- `bin/todo-gate-test`: `6/6 ok`.
- `grep` подтвердил `shell` в списке `WORK_TOOLS`.

Затронуты только разрешённые файлы: [index.js](/root/workspaces/tools/opencode-plugins/todo-gate/index.js) и [index.test.js](/root/workspaces/tools/opencode-plugins/todo-gate/index.test.js).

### Дальнейшие шаги

- Чтобы пройти Node-проверку, нужно разрешить поправить устаревший `plugin.test.js` или исключить его из запуска.
- Выбор владельца не требуется для текущего отчёта.
