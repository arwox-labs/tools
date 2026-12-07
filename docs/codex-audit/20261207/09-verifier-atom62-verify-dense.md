| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| 1. `grep -c '^## Блок' /root/.config/opencode/REPORT-FORMAT.md` | `3` | PASS |
| 2. `grep -c '^---$' /root/.config/opencode/REPORT-FORMAT.md` | `0` | PASS |
| 3. ``grep -c 'Линии `---` и лишние пустые строки запрещены' /root/.config/opencode/REPORT-FORMAT.md`` | `1` | PASS |
| 4. `/root/workspaces/tools/bin/contour-check 2>&1 \| grep -c 'OK формат-'` | `9` | PASS |
| 5. `/root/workspaces/tools/bin/contour-check 2>&1 \| grep 'формат-без-линий\\\|формат-плотность'` | `OK формат-без-линий 0`<br>`OK формат-плотность 3` | PASS |
| 6. `grep -c 'Проверка: <путь к паспорту>' /root/.config/opencode/REPORT-FORMAT.md` | `1` | PASS |

PASSPORT: PASS
