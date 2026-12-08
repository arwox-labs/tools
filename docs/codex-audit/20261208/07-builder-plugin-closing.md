## Что сделано

Изменены только [index.js](/root/workspaces/tools/opencode-plugins/todo-gate/index.js) и [plugin.test.js](/root/workspaces/tools/opencode-plugins/todo-gate/plugin.test.js). Команды с `git `, `gh ` и указанными инструментами закрытия разрешены без активного пункта при условии, что список непустой. Для остальных команд требование активного пункта сохранено.

## Проверки

1. `plugin.test.js`: `ℹ pass 22`, `ℹ fail 0`
2. `index.test.js`: `ℹ pass 11`, `ℹ fail 0`
3. `grep -c 'tail-guard' .../index.js`: `1`

Тест `rm x` с непустым списком и без `in_progress` подтверждает отказ `NO_ACTIVE_TODO`. Closing-команда без списка по-прежнему получает `NEED_LIST`.

## Итог

**Реализовано.**

### Дальнейшие шаги

- Изменения готовы для передачи лиду.
- Владельцу выбирать ничего не требуется.
