Цель: создать tools/bin/agent-runs-save — сохранить транскрипт текущей сессии в репозиторий и закоммитить его.

Разрешённые файлы: /root/workspaces/tools/bin/agent-runs-save (новый, bash, chmod 755).

Контракт:
- `agent-runs-save --help` → rc=0.
- `agent-runs-save [--session <ses_id>] [--repo <path>] [--no-commit]`: repo по умолчанию — поле `directory` сессии из базы (запрос read-only к session_v2/session), а если сессии нет — `git -C "$PWD" rev-parse --show-toplevel`; session по умолчанию `$OPENCODE_SESSION_ID`; вызывает `tools/bin/session-archive --session <id> --repo <repo>` (тот скрипт уже существует к моменту запуска; если его нет — rc=5 с сообщением `session-archive missing`).
- После экспорта: `git -C <repo> add docs/agent-runs`; при наличии изменений коммит `chore(runs): archive <ses8> <date>` с trailer `Session: <ses_id>`; push не делает (родной post-commit hook пушит сам).
- `--no-commit` — только экспорт.
- Идемпотентность: повторный запуск без новых сообщений не создаёт коммит и печатает `no change`.
- Коды: 0 ок, 2 usage, 3 нет сессии, 4 repo не git, 5 session-archive отсутствует.
- Печатать ровно одну итоговую строку: `RUNS session=<id> repo=<path> file=<relpath> commit=<sha|none>`.

Проверки:
1) `tools/bin/agent-runs-save --no-commit --session ses_dc4f6d2aaffeYjeJsg0yWtnBXv --repo /root/workspaces/projects` → rc=0, строка `RUNS ... file=docs/agent-runs/2026-12-03/...`.
2) повторный запуск с `--no-commit` → тот же file, без новых файлов (`git status --porcelain docs/agent-runs | wc -l` в projects не растёт).
3) `bash -n tools/bin/agent-runs-save` → rc=0.

Запреты: не пушить вручную, не делать `git add -A`, не трогать файлы вне `docs/agent-runs` и `tools/bin`, без сети.
Провал: коммит содержит файлы вне docs/agent-runs или сессия не найдена.