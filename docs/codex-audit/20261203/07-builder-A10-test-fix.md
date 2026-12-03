Исправил [bin/session-archive-test](/root/workspaces/tools/bin/session-archive-test). Проверка `idempotent` дважды экспортирует первый непустой Codex-транскрипт по алфавиту и сравнивает SHA-256 полученных Markdown-файлов. Проверка `export` по-прежнему проверяет живую сессию.

Для проверки `idempotent` передаю `docs/agent-runs/.test-tmp/` в `--repo`, поскольку экспортёр пишет Markdown и манифест под указанным корнем. Временный каталог удаляется при выходе.

- `bin/session-archive-test` → `RESULT: 7/7 passed`, код `0`.
- `bash -n bin/session-archive-test` → код `0`.
- Проверка наличия `.test-tmp` → `0`.
