Создал плагин в [index.js](/root/workspaces/tools/opencode-plugins/agent-runs/index.js) и документацию в [README.md](/root/workspaces/tools/opencode-plugins/agent-runs/README.md).

Плагин подписывается на `session.idle`, пропускает события без ID, запускает `agent-runs-save` в отдельном процессе с debounce 20 секунд и таймаутом 60 секунд. Вывод и ошибки пишутся с временными отметками в `/root/workspaces/tools/logs/agent-runs.log`. `ctx.storage` не используется, system prompt не меняется.

Проверки прошли: `node --check` вернул `rc=0`; `grep` нашёл `session.idle` и `agent-runs-save` по одному разу, `system.push` — ноль раз. Изменены только два разрешённых файла.
