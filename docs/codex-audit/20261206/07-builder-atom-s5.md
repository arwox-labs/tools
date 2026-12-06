**Вердикт: реализовано.**

Изменён только [bin/project-init-check](/root/workspaces/tools/bin/project-init-check). Скрипт проверяет обязательные поля, перечисленные файлы и лимит строк `AGENTS.md`; режим `--all` обходит 54 каталога и всегда завершает работу с кодом 0.

Проверки:

1. Живой проект: `OK /root/workspaces/projects/ytDownloader`, `rc=0`.
2. Покрытие: `покрытие: 3/54`.
3. `bash -n`: `rc=0`.

Запуск `code-agent --plan` завершился `Permission denied`; дальнейшая работа выполнена в рамках указанного файла и запретов.
