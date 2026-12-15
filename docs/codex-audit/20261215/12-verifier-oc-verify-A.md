# oc-verify-A — `26-verifier-oc-A.md`

`bash bin/oc-session-key-test` из `/root/workspaces/tools` вернул `rc=1`. Проверка монтирования прошла. Верификатор остановил скрипт перед `node`, поскольку тот создаёт временный каталог.
```text
/root/.local/share/opencode / ro,nosuid,nodev,relatime
/root/.local/share/opencode/opencode.db / ro,nosuid,nodev,relatime
/root/.local/share/opencode/opencode.db-wal / ro,nosuid,nodev,relatime
/root/.local/share/opencode/opencode.db-shm / ro,nosuid,nodev,relatime
BLOCKED: fixture creation disabled by read-only verification
```
`grep -n CODEX_ROLE_EXEC_STUB bin/codex-role` → `20:       CODEX_ROLE_EXEC_STUB selects a test executable in place of Codex.` · `207:if [[ -v CODEX_ROLE_EXEC_STUB ]]; then` · `208:    codex_exec=("$CODEX_ROLE_EXEC_STUB" exec --opencode-session-id "$expected_opencode_session_id")` · `550:    if [[ ! -v CODEX_ROLE_EXEC_STUB ]] && list_codex_sessions >"$session_snapshot"; then` · `593:    if [[ -v CODEX_ROLE_EXEC_STUB ]]; then`
По коду при незаданной заглушке сохраняются `${CODEX_ROLE_EXEC_BIN:-codex} exec`, снимок сессий и обработка транскрипта (`bin/codex-role:206,550,553,595`). Хук передаёт `sessionID` в `--opencode-session-id` (`opencode-plugins/delegation-enforce/index.js:56,62`).
Прямые вызовы с пропуском проверки roadmap завершились до `mkdir` и запуска Codex. Пустой ID → `rc=2`, `missing or invalid inherited OpenCode session ID`. Конфликтующий ID → `rc=2`, `conflicting OpenCode session IDs` (`bin/codex-role:158,211`).
`sqlite3 -readonly`: `SELECT count(*) FROM call_capture;` до и после проверки → `rc=1`, `no such table: call_capture`. Счётчик таблиц с этим именем в `main.sqlite_schema` → `0`, `rc=0`. Подтверждён `ro` для всех 4 путей. Число строк подтвердить невозможно.

FAIL
PASSPORT: FAIL: полный тест заблокирован запретом записи, в live DB отсутствует таблица call_capture.
