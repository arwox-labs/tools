| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| 1. `/root/workspaces/tools/bin/mcp-check; echo rc=$?` | `OK opencode:tavily`<br>`OK opencode:vibecode`<br>`OK opencode:context7`<br>`OK opencode:codebase-memory-mcp`<br>`OK codex:codebase-memory-mcp`<br>`OK codex:context7`<br>`OK codex:tavily`<br>`OK codex:vibecode`<br>`mcp-check: 8/8 ok`<br>`rc=0` | PASS |
| 2. `grep -c 'mcp-check' /root/workspaces/tools/bin/contour-check` | `1` | PASS |
| 3. `bash -n /root/workspaces/tools/bin/contour-check && echo syntax_ok` | `syntax_ok` | PASS |
| 4. ``grep -c 'explore` has no MCP tools' /root/.config/opencode/AGENTS.md`` | `1` | PASS |
| 5. `grep -c '^## ' /root/workspaces/projects/docs/codex-audit/20261207/mcp-tools-audit.md` | `5` | PASS |
| 6. `grep -c 'mcp-check: 8/8 ok' /root/workspaces/projects/docs/codex-audit/20261207/mcp-tools-audit.md` | `1` | PASS |

PASSPORT: PASS
