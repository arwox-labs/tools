## Что сделано

Созданы исполняемые скрипты [job](/root/workspaces/tools/bin/job) и [job-test](/root/workspaces/tools/bin/job-test). Runner поддерживает `start`, `status`, `stop` и `list`; `start` принимает команду как набор аргументов или одной строкой. Логи и состояние хранятся в `tools/state/jobs`.

## Что это значит

`setsid` и `nohup` доступны. Проверки завершились успешно:

- `bash -n bin/job` — exit 0.
- `bash bin/job-test` — 8 passed, 0 failed.
- Demo завершился с `EXIT: 0` и `TAIL: ok`.

## Итог

**Реализовано.** Изменены только 2 разрешённых файла.

### Дальнейшие шаги

- Дополнительных действий не требуется.
- Выбор владельца не требуется.
