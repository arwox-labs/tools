Цель: создать регрессионный тест bin/session-archive-test и прогнать его.

Разрешённые файлы: /root/workspaces/tools/bin/session-archive-test (новый, bash, 755).

Контракт:
- `session-archive-test` печатает для каждой проверки строку `PASS: <имя>` или `FAIL: <имя> — <причина>`, в конце `RESULT: n/m passed`; rc=0 только если все прошли.
- Проверки:
  1 `help` — `bin/session-archive --help` и `bin/agent-runs-save --help` возвращают rc=0.
  2 `export` — `bin/agent-runs-save --no-commit --session ses_dc4f6d2aaffeYjeJsg0yWtnBXv --repo <репозиторий tools>` rc=0, файл из строки `RUNS ... file=` существует, ≥10000 байт, содержит `## [1]`.
  3 `idempotent` — повторный экспорт той же сессии: sha256 файла в `docs/agent-runs/<date>/manifest.json` не изменился.
  4 `plugin-syntax` — `node --check opencode-plugins/agent-runs/index.js` rc=0.
  5 `roles` — `bin/codex-role --list` rc=0, содержит `builder` со `gpt-6.2-sol` и строку `log-auditor`.
  6 `syntax` — `bash -n bin/agent-runs-save` rc=0 и `PYTHONDONTWRITEBYTECODE=1 python3 -m py_compile bin/session-archive` rc=0 (кэш не писать).
  7 `codex-transcript` — в `docs/codex-audit/20261203/` есть файл `*.transcript.jsonl` размером >0.
- Тест не меняет файлы вне `docs/agent-runs/`, не коммитит, не ходит в сеть, базу открывает только на чтение.

Проверки:
1) `bin/session-archive-test` → rc=0 и `RESULT: 7/7 passed` (если что-то не так — тест обязан показать FAIL).
2) `bash -n bin/session-archive-test` → rc=0.

Запреты: не править проверяемые скрипты, не подгонять тест под результат (запрещено печатать PASS без выполнения команды), не удалять существующие архивы.
Провал: тест печатает PASS при ненулевом коде проверяемой команды.