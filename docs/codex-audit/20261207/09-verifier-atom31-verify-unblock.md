| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| 1. Строки контракта, `xvfb-run`, `no-sandbox` | `75 /root/workspaces/projects/ytDownloader/docs/agents/AGENT-CONTRACT.md`<br>`2`<br>`2` | PASS |
| 2. `grep -c '0 ревью' /root/workspaces/projects/ytDownloader/AGENTS.md` | `1` | PASS |
| 3. `cd /root/workspaces/projects/ytDownloader && /root/workspaces/tools/bin/init-flag check .` | `STATE=ready` | PASS |
| 4. Строки решения, `grep -c '^## '` | `82 /root/workspaces/projects/docs/decisions/2026-12-07-agents-autopilot-unblock.md`<br>`6` | PASS |
| 5. `git log --oneline -3` | `266a55a opencode-deepseek-v4.1-flash-1017: docs(agents): фактическая защита ветки main (#31)`<br>`7bc40c3 opencode-deepseek-v4.1-flash-1017: docs(agents): контракт работы агентов и флаг инициализации (#30)`<br>`5b50921 opencode-deepseek-v4.1-flash-1017: docs(recovery): план восстановления, чек-лист и рабочий цикл проекта (#29)` | PASS |
| 6. `AGENT-CONTRACT` в панели `cl:1.0` | `1` | PASS |
| 7. `/root/workspaces/tools/bin/delegation-gate-test`, код `0` | `delegation-gate-test: 6/6 ok` | PASS |
| 7. `/root/workspaces/tools/bin/todo-gate-test`, код `0` | `todo-gate-test: 4/4 ok` | PASS |

PASSPORT: PASS
