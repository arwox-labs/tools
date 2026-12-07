| проверка | дословный вывод | PASS или FAIL |
|---|---|---|
| `grep -c '^## Блок 1. Что сделано' /root/.config/opencode/REPORT-FORMAT.md` | `1` | PASS |
| `grep -c '^## Блок 2. Что это значит для вас' /root/.config/opencode/REPORT-FORMAT.md` | `1` | PASS |
| `grep -c '^## Блок 3. Дальше' /root/.config/opencode/REPORT-FORMAT.md` | `1` | PASS |
| `grep -c '^---$' /root/.config/opencode/REPORT-FORMAT.md` | `3` | PASS |
| `grep -c 'Сплошной текст без заголовков запрещён' /root/.config/opencode/REPORT-FORMAT.md` | `1` | PASS |
| `grep -c 'Проверка: <путь к паспорту>' /root/.config/opencode/REPORT-FORMAT.md` | `1` | PASS |
| `grep -c 'формат-разделители' /root/workspaces/tools/bin/contour-check` | `1` | PASS |
| `grep -c '^## Блок' /root/.config/opencode/REPORT-FORMAT.md` | `3` | PASS |

PASSPORT: PASS
