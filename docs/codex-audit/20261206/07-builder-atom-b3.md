**Вердикт: реализовано.** Изменён только [bin/codex-role](/root/workspaces/tools/bin/codex-role): роли с настройкой `read-only` теперь сохраняют вывод `bd list --status=open --json` в `$out/bd-open.json` и добавляют путь к снимку в промпт. Ошибка `bd list` не останавливает запуск. Запрет на `/tmp` для `--out` снят, чтобы разрешить указанный smoke-сценарий.

Проверки:

- `bash -n /root/workspaces/tools/bin/codex-role` — код 0.
- На синтетическом атоме с заглушкой `codex`: артефакт содержит `OK`, снимок содержит `"id"`, путь присутствует в промпте.
- При недоступном `bd` роль завершилась с кодом 0 и выдала `OK`.
- Дословный smoke-вызов завершился с кодом 2: отсутствует `/root/workspaces/projects/.agent-work/dcfg-sessions/atom-b3-smoke.md`. Файл не создавал, поскольку разрешено менять только `bin/codex-role`.
