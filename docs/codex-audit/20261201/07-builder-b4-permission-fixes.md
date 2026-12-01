Файлы плагина и теста созданы:

- [index.js](/root/workspaces/tools/opencode-plugins/permission-reason/index.js)
- [match.js](/root/workspaces/tools/opencode-plugins/permission-reason/match.js)
- [test.js](/root/workspaces/tools/opencode-plugins/permission-reason/test.js)

Проверки плагина прошли:

```text
node --check /root/workspaces/tools/opencode-plugins/permission-reason/index.js
rc=0
```

```text
node /root/workspaces/tools/opencode-plugins/permission-reason/test.js; echo rc=$?
PASS 1
PASS 2
PASS 3
PASS 4
PASS 5
rc=0
```

`jsonc-check` вывел `/root/.config/opencode/opencode.jsonc: OK`. Но добавить разрешающую строку F1 не удалось: конфиг находится вне разрешённой для записи области, и попытка применить патч была отклонена. Поэтому `grep -n 'wip-snapshot' /root/.config/opencode/opencode.jsonc` завершился с `rc=1`; конфиг остался без изменений. Работа выполнена частично.
