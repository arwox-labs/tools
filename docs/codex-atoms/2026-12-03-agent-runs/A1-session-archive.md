Цель: создать tools/bin/session-archive — экспорт полного транскрипта сессии в markdown внутри git-репозитория.

Разрешённые файлы: /root/workspaces/tools/bin/session-archive (новый, python3, chmod 755).

Контракт:
- `session-archive --help` → rc=0, usage.
- `session-archive --session <ses_id> --repo <path> [--max-bytes N] [--dry-run]`: SQLite только read-only `file:/root/.local/share/opencode/opencode.db?mode=ro`; поддержать V2 (`session_v2`, `session_message`, `session_part`) и V1 (`session`, `message`, `part`); дочерние сессии (`parent_id`) экспортировать отдельными файлами с полем parent.
- `session-archive --codex <rollout.jsonl> --repo <path>`: rollout Codex (jsonl) в тот же markdown.
- Вывод: `<repo>/docs/agent-runs/<YYYY-MM-DD>/<HHMMSS>-<agent>-<ses8>-<slug>.md`; front-matter YAML: session, parent, title, agent, model, directory, created, updated, tokens{input,cache_read,output}, archived, source.
- Тело: `## [n] <role> <iso>`, части: text как есть, reasoning блоком `### reasoning`, tool блоком `### tool <name> (<status>)` с input/output JSON.
- Лимит `--max-bytes` (по умолчанию 3145728): при превышении `<base>.partNN.md`, в месте обрезки `<!-- truncated N bytes -->`.
- Пишет `<date>/manifest.json`: массив {session,agent,file,sha256,bytes,messages}.
- Коды: 0 ок, 2 usage, 3 сессия не найдена, 4 db недоступна.

Проверки:
1) `tools/bin/session-archive --help` → rc=0.
2) `tools/bin/session-archive --session ses_dc52ba2dcffe4ZOn02W5hqmSnm --repo /root/workspaces/projects` → rc=0; файл в projects/docs/agent-runs/2026-12-03/ существует и содержит `## [1]`.
3) повторный запуск → sha256 файла в manifest.json не изменился.

Запреты: не изменять opencode.db (только mode=ro), не писать вне `<repo>/docs/agent-runs`, не трогать иные файлы, без сети.
Провал: файл в `<repo>/docs/agent-runs/<date>/` пуст или не содержит текста сообщений.