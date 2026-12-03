Цель: codex-role сохраняет полный rollout каждого запуска Codex рядом с артефактом и, при `--repo`, в репозитории.

Разрешённые файлы: /root/workspaces/tools/bin/codex-role (правка), /root/workspaces/tools/docs/codex-atoms/2026-12-03-agent-runs/A4-note.md (короткая заметка, 5 строк).

Контракт:
- В начале запуска зафиксировать `start_ts=$(date +%s)`.
- После завершения `codex exec` найти самый свежий файл `*.jsonl` в `/root/.codex/sessions/` с mtime ≥ start_ts (`find /root/.codex/sessions -name '*.jsonl' -newermt "@$start_ts" -printf '%T@ %p\n' | sort -n | tail -1`).
- Если найден и непуст: `cp` в `<out>/<NN>-<role>-<atom>.transcript.jsonl`; переменная `transcript=<абсолютный путь или none>`.
- Если передан новый необязательный флаг `--repo DIR` и файл найден: выполнить `tools/bin/session-archive --codex <jsonl> --repo <DIR>` (скрипт уже существует), ошибку не считать фатальной — дописать в stderr одну строку.
- В машинную строку RUNNER добавить в конец ключ ` transcript=<path|none>`; остальные ключи и их порядок не менять.
- Usage и `--list` дополнить строкой про `--repo DIR`.
- Никаких новых зависимостей, только bash и coreutils.

Проверки:
1) `bash -n tools/bin/codex-role` → rc=0.
2) `tools/bin/codex-role --list` → rc=0, 12 ролей (вывод не изменился).
3) После одного реального атома (например `reporter`) в `<out>` есть `<NN>-reporter-*.transcript.jsonl` размером > 0.

Запреты: не менять модели/effort/песочницы в role_spec, не менять коды возврата, не трогать lock, без сети и без новых каталогов.
Провал: RUNNER без ключа transcript или потерян прежний формат строки.