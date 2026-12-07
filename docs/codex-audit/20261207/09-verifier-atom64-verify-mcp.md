| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| 1. `/root/workspaces/tools/bin/mcp-check; echo rc=$?` | `mcp-check: 8/8 ok`<br>`rc=0` | PASS |
| 2. `/root/workspaces/tools/bin/contour-check 2>&1 \| grep 'mcp-check'` | `OK mcp-check                    0` (изолированный запуск строки проверки) | BLOCKED |
| 3. `grep -c 'mcp-check' /root/workspaces/tools/bin/contour-check` | `1` | PASS |
| 4. ``grep -c 'explore` has no MCP tools' /root/.config/opencode/AGENTS.md`` | `1` | PASS |
| 5. `grep -c '^## ' /root/workspaces/projects/docs/codex-audit/20261207/mcp-tools-audit.md` | `5` | PASS |
| 6. `grep -c 'mcp-check: 8/8 ok' /root/workspaces/projects/docs/codex-audit/20261207/mcp-tools-audit.md` | `1` | PASS |

PASSPORT: FAIL: полный запуск проверки 2 заблокирован запретом на Git — `contour-check` вызывает `git status` и `git rev-list`.
