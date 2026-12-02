Готово. В [index.js](/root/workspaces/tools/opencode-plugins/no-tails/index.js:66) добавлена проверка и запись `tail-event/<sessionID>` до обработки сообщения. В [plugin.test.js](/root/workspaces/tools/opencode-plugins/no-tails/plugin.test.js:65) добавлен сценарий: повторный `evt_same` не вызывает второй prompt, а новый ID вызывает.

Проверки прошли:

- `node --test opencode-plugins/no-tails/` — 0 ошибок.
- Прямой запуск `plugin.test.js` — 3 теста прошли, включая новый.
- `grep -n "tail-event/" opencode-plugins/no-tails/index.js` нашёл ключ на строке 66.
