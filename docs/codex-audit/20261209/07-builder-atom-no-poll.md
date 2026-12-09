## Что сделано

Созданы [index.js](/root/workspaces/tools/opencode-plugins/no-poll/index.js) и [test.mjs](/root/workspaces/tools/opencode-plugins/no-poll/test.mjs). Добавлена ссылка `/root/.config/opencode/plugins/no-poll` на `/root/workspaces/tools/opencode-plugins/no-poll`.

## Что это значит

Плагин блокирует вызовы `shell`, начинающиеся с `sleep` на 60 секунд или дольше. Внутренние ошибки обработчика пропускаются.

## Итог

**Реализовано.** Проверки: `PASS 6/6`; экспортированы `function function`; ссылка указывает на целевой каталог.
