Паспорт по пути `/root/workspaces/projects/docs/passport/20261215-opencode-live-todo-contract.md` не создан. Песочница запретила запись за границей рабочего проекта. Отчёт приведён ниже.

FAIL

- **A.** `24-builder-oc-A.md` зафиксировал `rc=1` во всех 4 запусках реального Codex из-за прав каталога сокета. `25-builder-oc-A2.md` и `28-tester-oc-AB.md` зафиксировали `rc=0` в 4 вызовах с заглушкой в 2 сессиях. Пустой и конфликтующий ID дали `rc=2`. Передача ID реальному Codex остаётся непроверенной.
- **B.** `27-builder-oc-B.md` и `28-tester-oc-AB.md` подтвердили `rc=0`, 3 принятых полных снимка, сохранение ID и обнаружение преждевременного действия. Свежий `grep` нашёл требование обновить список через нативный `todowrite` до следующего действия в `opencode-plugins/todo-gate/index.js:30`.
- **C.** `29-builder-oc-C.md` подтвердил `rc=0` на 4 снимках. Правило из `32-builder-oc-C-rule.md` найдено. В нём отсутствует требование сохранить все затронутые пункты при неоднозначной ссылке, которое проверял тест.
- **D.** `30-builder-oc-D.md` подтвердил `rc=0` для повторного использования ссылки и свежего чтения динамических фактов. Правило из `33-builder-oc-D-rule.md` найдено.
- **E.** `31-builder-oc-E.md` зафиксировал 5 пройденных тестов и `rc=0`. Все 4 текущих размера равны лимитам.
- **SQLite.** В отчёте тестировщика `sqlite3 -readonly` вернул `0` строк захвата. Песочница отклонила свежий вызов до исполнения с `approval required by policy, but AskForApproval is set to Never`. Свежих результатов для подсчёта и `PRAGMA quick_check` нет.
- **Имя артефакта.** `28-tester-oc-test-AB.md` отсутствует. Прочитан `28-tester-oc-AB.md` с заголовком `ATOM oc-test-AB`.

```text
/root/workspaces/projects/docs/agent-rules/global/scope-goal-evidence.md:175:Within each contract (1 OpenCode session keyed by the full `OPENCODE_SESSION_ID`), each full external task ID in an owner message maps to exactly 1 native todo item with a stable item ID. Match external task IDs by exact equality. Prefix matching is forbidden because `17` and `170` identify different tasks. A clarification updates only the text of the item for that exact ID. An owner message without an external task ID creates a local todo item.
/root/workspaces/projects/docs/agent-rules/global/context.md:166:**Fact reuse.** Look up each static fact (documentation, API documentation, best practices, or registry paths) once through `docs/INDEX.md` or the registry and store its source link in the TODO item. Re-verify each dynamic fact (live sessions, running processes, current counters, or file state) with a fresh observation before every use. Reuse of a stale value is forbidden.
bin/codex-role:20:       CODEX_ROLE_EXEC_STUB selects a test executable in place of Codex.
bin/codex-role:207:if [[ -v CODEX_ROLE_EXEC_STUB ]]; then
bin/codex-role:208:    codex_exec=("$CODEX_ROLE_EXEC_STUB" exec --opencode-session-id "$expected_opencode_session_id")
bin/codex-role:550:    if [[ ! -v CODEX_ROLE_EXEC_STUB ]] && list_codex_sessions >"$session_snapshot"; then
bin/codex-role:593:    if [[ -v CODEX_ROLE_EXEC_STUB ]]; then
opencode-plugins/delegation-enforce/index.js:62:      const boundCommand = `${command.trim()} --opencode-session-id ${sessionID}`;
opencode-plugins/delegation-enforce/index.js:87:          env: { ...env, OPENCODE_SESSION_ID: sessionID },
```

```text
-rwxr-xr-x 1 root root 2587 Dec 15 13:07 /root/workspaces/tools/bin/oc-fact-reuse-test
-rwxr-xr-x 1 root root 6569 Dec 15 13:02 /root/workspaces/tools/bin/oc-owner-turn-test
-rwxr-xr-x 1 root root 4870 Dec 15 12:59 /root/workspaces/tools/bin/oc-session-key-test
-rwxr-xr-x 1 root root 3860 Dec 15 13:05 /root/workspaces/tools/bin/oc-task-link-test
-rwxr-xr-x 1 root root 9670 Dec 15 13:10 /root/workspaces/tools/bin/project-init-checks
-rwxr-xr-x 1 root root 5222 Dec 15 13:10 /root/workspaces/tools/bin/project-init-checks-test
25203 /root/.config/opencode/AGENTS.md
 3729 /root/AGENTS.md
10987 /root/workspaces/AGENTS.md
17402 /root/workspaces/projects/AGENTS.md
57321 total
```

PASSPORT: FAIL: свежая проверка SQLite заблокирована, в правиле C отсутствует обработка неоднозначной ссылки, запись паспорта запрещена песочницей
