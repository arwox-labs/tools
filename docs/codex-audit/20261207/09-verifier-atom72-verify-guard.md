| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| 1. `/root/workspaces/tools/bin/report-guard-test; echo rc=$?` | `ok closed report`<br>`ok open report 1 step`<br>`ok open report 2 steps`<br>`ok open report 3 steps`<br>`ok closed with remaining step`<br>`ok open with no steps`<br>`ok open with empty block 3`<br>`ok line after final`<br>`ok plain discussion`<br>`report-guard-test: 9/9 ok`<br>`rc=0` | PASS |
| 2. `/root/workspaces/tools/bin/tail-guard /tmp/rg2.txt; echo rc=$?` | `REPORT-GUARD: закрытый итог с остатком работы`<br>`rc=1` | PASS |
| 3. `/root/workspaces/tools/bin/tail-guard /tmp/rg4.txt; echo rc=$?` | `rc=0` | PASS |
| 4. `/root/workspaces/tools/bin/tail-guard /tmp/rg3.txt; echo rc=$?` | `rc=0` | PASS |
| 5. `grep -c 'report-guard' /root/workspaces/tools/bin/tail-guard` | `2` | PASS |
| 6. `grep -c 'Итог: задача открыта' /root/.config/opencode/REPORT-FORMAT.md` | `1` | PASS |
| 7. `grep -c '^## ' /root/.config/opencode/REPORT-FORMAT.md` | `9` | PASS |

PASSPORT: PASS
