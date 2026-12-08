### Что сделано

Изменены только [bin/plugin-contract](/root/workspaces/tools/bin/plugin-contract) и [bin/plugin-contract-test](/root/workspaces/tools/bin/plugin-contract-test). Добавлены распознавание `ctx.*.hook(...)`, вывод `CTX-SUBSCRIBE` для подписок и 3 события, используемых активными плагинами. Проверка неизвестных ключей сохранена. Добавлены 2 тестовых случая.

### Что это значит

Обе ложные находки для `context` и `todo-gate` устранены; подписки отмечаются как `CTX-SUBSCRIBE`. Плагины без признаков регистрации по-прежнему дают `NO-HOOKS`.

### Итог

**Реализовано.** Все 3 проверки прошли:

- `bin/plugin-contract-test | tail -1` → `plugin-contract-test: 9 passed, 0 failed`
- `bin/plugin-contract; echo rc=$?` → `PLUGIN-CONTRACT: ok 8`, `rc=0`
- `bin/plugin-contract | grep -c 'UNKNOWN\|NO-HOOKS'` → `0`

### Дальнейшие шаги

- Изменения готовы к проверке лидом.
- Выбор владельца не требуется.
