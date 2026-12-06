| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| 1. Каталоги `superpowers-*` / каталоги без `SKILL.md` | `15`<br>`0` | PASS |
| 2. `cred-find tavily` · `rc=0` | `HIT service=tavily vars=TAVILY_API_KEY file=/root/workspaces/secrets/services/tavily.env auth=unknown index=2026-10-25` | PASS |
| 3. `cred-find zz-none-zz` · `rc=3` | `NOT-FOUND query=zz-none-zz tried=none sources=registry,live index_age_hours=1014` | PASS |
| 4. `Secret lookup before asking` | `/root/.codex/AGENTS.md:1`<br>`/root/.config/opencode/AGENTS.md:1` | PASS |
| 5. `Communication format` | `/root/.codex/AGENTS.md:1`<br>`/root/.config/opencode/AGENTS.md:1` | PASS |
| 6. SQLite, 06.12.2026 по Москве · assistant-сообщения `alibaba-token-plan` / сумма `cache.read` | `0\|0` | FAIL |
| 7. `/root/workspaces/projects` · строки `git status --porcelain` / расхождение `origin/main...HEAD` | `0`<br>`0	0` | PASS |
| 7. `/root/workspaces/tools` · строки `git status --porcelain` / расхождение `origin/main...HEAD` | `4`<br>`0	0` | FAIL |

PASSPORT: FAIL: в SQLite найдено 0 сообщений вместо ожидаемых ≈2076. В `/root/workspaces/tools` статус Git содержит 4 строки при требуемых 0.
