Созданы исполняемые скрипты [utf8-guard](/root/workspaces/tools/bin/utf8-guard) и [utf8-guard-test](/root/workspaces/tools/bin/utf8-guard-test).

Проверки вывели:

```text
bash -n: пустой вывод
utf8-guard-test: PASS
utf8-guard: OK 1 files
```

Правка хука не выполнена: `/root/workspaces/projects/.githooks/pre-commit` находится вне разрешённой для записи области. Запись была отклонена и командой, и патчем. Поэтому весь атом пока не завершён.
