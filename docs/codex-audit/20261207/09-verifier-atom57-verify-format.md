Названия 3 блоков совпадают с решением владельца дословно и идут в утверждённом порядке: «Что сделано», «Что это значит для вас», «Дальше». Строка «Итог» присутствует.

| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| 1. `grep -c '^Блок ' /root/.config/opencode/REPORT-FORMAT.md` | `3` | PASS |
| 2. `grep -c 'Заголовок — 1 строка' /root/.config/opencode/REPORT-FORMAT.md` | `1` | PASS |
| 3. `grep -c 'Итог: задача закрыта, вопросов к вам нет' /root/.config/opencode/REPORT-FORMAT.md` | `1` | PASS |
| 4. `grep -c 'Проверка: <путь к паспорту>' /root/.config/opencode/REPORT-FORMAT.md` | `1` | PASS |
| 5. `grep -c 'Нужен ваш выбор' /root/.config/opencode/REPORT-FORMAT.md` | `1` | PASS |
| 6. `grep -c 'Дальнейшие шаги' /root/.config/opencode/REPORT-FORMAT.md` | `0` | PASS |
| 7. `wc -l /root/workspaces/projects/docs/decisions/2026-12-07-communication-format-approved.md` | `20 /root/workspaces/projects/docs/decisions/2026-12-07-communication-format-approved.md` | PASS |
| 8. `grep -c 'approved-communication-format' /root/workspaces/projects/docs/decisions/2026-12-07-communication-format-approved.md` | `1` | PASS |

PASSPORT: PASS
