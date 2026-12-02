Изменил [index.js](/root/workspaces/tools/opencode-plugins/no-tails/index.js): подписка слушает `session.execution.succeeded` и `session.execution.failed`, берёт ID из `ev.data?.sessionID` с запасными вариантами, изолирует ошибки каждого события и ожидает вызовы storage.

Добавил [plugin.test.js](/root/workspaces/tools/opencode-plugins/no-tails/plugin.test.js). Явный запуск теста прошёл: **2/2**, включая ровно один prompt с текстом, начинающимся с `CORRECTION`, и отсутствие prompt для чистого сообщения. Указанная команда `node --test opencode-plugins/no-tails/` завершилась с 0 ошибок, но вывела один suite без отдельных тестов.

Поиск `session.idle` нашёл одно совпадение в `README.md`. Удалить его нельзя, не нарушив запрет редактировать README; в `index.js` старого события нет.
