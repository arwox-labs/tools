| проверка | дословный вывод | PASS или FAIL |
|---|---|---|
| 1. `cd /root/workspaces/projects && git status --porcelain \| grep -c '^ D'` | `265` | PASS |
| 2. `ls docs/tz \| wc -l` | `159` | PASS |
| 2. `ls docs/config-contour-2708 \| wc -l` | `15` | PASS |
| 2. `ls docs/csb-updates \| wc -l` | `11` | PASS |
| 3. `git status --porcelain \| grep -cE 'docs/(agent-rules\|decisions\|passport\|plans\|reference\|archive\|audit)/\|^specs/'` | `0` | PASS |
| 4. `find docs/agent-rules -name '*.md' \| wc -l` | `24` | PASS |
| 4. `ls docs/decisions \| wc -l` | `11` | PASS |
| 4. `ls docs/passport \| wc -l` | `1` | PASS |
| 4. `cat specs/122-init-on-entry/spec.md \| wc -l` | `177` | PASS |
| 5. `find . -maxdepth 3 -name '*.md' -newer docs/plans/2026-12-06-master-roadmap.md \| wc -l` | `63` | PASS |
| 6. `ls /root/workspaces/projects/.agent-work/backup/ledger.tsv` | `/root/workspaces/projects/.agent-work/backup/ledger.tsv` | PASS |
| 7. `git status --porcelain \| grep -c '^??'` | `0` | PASS |

PASSPORT: PASS
