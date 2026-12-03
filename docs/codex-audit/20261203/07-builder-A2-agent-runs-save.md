Создал исполняемый [agent-runs-save](/root/workspaces/tools/bin/agent-runs-save) с режимом `755`. Проверки `bash -n` и `--help` прошли.

Экспорт в `/root/workspaces/projects` не удался: файловая система вернула `Read-only file system` при создании `docs/agent-runs`. Поэтому повторный экспорт и проверку идемпотентности выполнить не удалось. Коммит и пуш не запускал: задание запрещает их выполнять.
