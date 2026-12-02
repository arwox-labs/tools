Исправлено в [index.js](/root/workspaces/tools/opencode-plugins/no-tails/index.js:71): `tail-msg` записывается только при наличии `msgId`, ошибки обработчика сохраняются в `tail-error/<sessionID>`. В [plugin.test.js](/root/workspaces/tools/opencode-plugins/no-tails/plugin.test.js) добавлен тест без `info.id`; хранилище в тесте отклоняет `undefined`.

Проверка: **29 тестов, 0 ошибок**. Grep нашёл условную запись на строке 71.
