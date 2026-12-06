| Проверка | Команда | Дословный вывод | PASS или FAIL |
|---|---|---|---|
| 1. Имя сервиса, `rc=0` | `/root/workspaces/tools/bin/cred-find tavily` | `HIT service=tavily vars=TAVILY_API_KEY file=/root/workspaces/secrets/services/tavily.env auth=unknown index=2026-10-25` | PASS |
| 2. Домен, 1 строка HIT, `rc=0` | `/root/workspaces/tools/bin/cred-find mcp.tavily.com` | `HIT service=tavily vars=TAVILY_API_KEY file=/root/workspaces/secrets/services/tavily.env auth=unknown index=2026-10-25 matched=tavily` | PASS |
| 3. Неизвестный сервис, `rc=3` | `/root/workspaces/tools/bin/cred-find zz-none-zz` | `NOT-FOUND query=zz-none-zz tried=none sources=registry,live index_age_hours=1014` | PASS |
| 4. Самотест, `rc=0` | `/root/workspaces/tools/bin/cred-find-test` | `cred-find-test: 9/9 ok` | PASS |
| 5. Правило 20, по 1 строке в каждом файле, `rc=0` | `grep -c 'cred-find' /root/.codex/AGENTS.md /root/.config/opencode/AGENTS.md` | `/root/.codex/AGENTS.md:1`<br>`/root/.config/opencode/AGENTS.md:1` | PASS |
| 6. JSON, 0 совпадений, `cred-find rc=0`, `grep rc=1` | <code>/root/workspaces/tools/bin/cred-find tavily --json &#124; grep -c 'sk-\&#124;API_KEY=[A-Za-z0-9]'</code> | `0` | PASS |

PASSPORT: PASS
