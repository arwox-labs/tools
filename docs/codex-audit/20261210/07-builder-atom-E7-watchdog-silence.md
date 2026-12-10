Реализовано в [agent-watchdog](/root/workspaces/tools/bin/agent-watchdog) и [agent-watchdog-test](/root/workspaces/tools/bin/agent-watchdog-test).

Добавлены `--io-sample` (по умолчанию 3), замер `write_bytes` и обязательный явный `--max-age` для `--kill`. Убийство допускается при `age >= max-age` и `delta=0`; недоступный IO сохраняет процесс.

Проверки:

- Самотест: `PASS 5/5`, rc=0.
- `--kill --ps-file /dev/null`: `REFUSE: --kill requires explicit --max-age`, rc=2.
- `grep -c 'write_bytes'`: 4.
- `bash -n`: rc=0.

Процессы не убивались, git-команды не выполнялись.

Дальнейшие шаги:
- Передать патч лиду для проверки; выбор владельца не требуется.
