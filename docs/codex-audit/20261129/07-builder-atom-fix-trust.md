В [codex-atom](/root/workspaces/tools/bin/codex-atom) удалён `--trust`.

- `bash -n`: 0
- `grep -c -- '--trust'`: 0
- `grep -c 'ignore-user-config'`: 1

Указанный запуск завершился ошибкой: Codex не смог инициализировать app-server из-за `Read-only file system` (код 29). Поэтому создание `/tmp/opencode/atomtest/ok.txt` со строкой `OK` не подтверждено. **Приёмка тестового запуска не выполнена.**
