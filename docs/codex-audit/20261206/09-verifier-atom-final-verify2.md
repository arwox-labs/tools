| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| 1. `ls -d /root/.agents/skills/superpowers-* \| wc -l` | `15` | PASS |
| 1. `for l in /root/.agents/skills/superpowers-*; do test -f "$l/SKILL.md" \|\| echo BROKEN; done` | | PASS |
| 2. `/root/workspaces/tools/bin/skills-link-superpowers --check` (rc=0) | `source=/root/.codex/plugins/cache/openai-curated-remote/superpowers/7.0.1 linked=15 broken=0 removed=0` | PASS |
| 3. `/root/workspaces/tools/bin/cred-find tavily` (rc=0) | `HIT service=tavily vars=TAVILY_API_KEY file=/root/workspaces/secrets/services/tavily.env auth=unknown index=2026-10-25` | PASS |
| 4. `/root/workspaces/tools/bin/cred-find zz-none-zz` (rc=3) | `NOT-FOUND query=zz-none-zz tried=none sources=registry,live index_age_hours=1014` | PASS |
| 5. `grep -c 'Secret lookup before asking' /root/.codex/AGENTS.md /root/.config/opencode/AGENTS.md` | `/root/.codex/AGENTS.md:1`<br>`/root/.config/opencode/AGENTS.md:1` | PASS |
| 5. `grep -c 'Communication format' /root/.codex/AGENTS.md /root/.config/opencode/AGENTS.md` | `/root/.codex/AGENTS.md:1`<br>`/root/.config/opencode/AGENTS.md:1` | PASS |
| 6. `cd /root/.local/share/opencode && sqlite3 opencode.db "SELECT COUNT(*), SUM(json_extract(data,'\$.tokens.cache.read')), SUM(json_extract(data,'\$.tokens.input')) FROM session_message m JOIN session_v2 s ON s.id=m.session_id WHERE json_extract(s.model,'\$.providerID')='alibaba-token-plan' AND m.type='assistant' AND m.time_created > 1796400000000;"` | `2112\|268432887\|4656756` | PASS |
| 7. `/root/workspaces/projects` · `git status --porcelain \| wc -l` | `0` | PASS |
| 7. `/root/workspaces/projects` · `git rev-list --left-right --count origin/main...HEAD` | `0	0` | PASS |
| 7. `/root/workspaces/tools` · `git status --porcelain \| wc -l` | `2` | FAIL |
| 7. `/root/workspaces/tools` · `git rev-list --left-right --count origin/main...HEAD` | `0	0` | PASS |

PASSPORT: FAIL: проверка 7 в /root/workspaces/tools вернула 2 строки статуса при требуемом 0.
