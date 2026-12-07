| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| 1. Файл существует | `/root/workspaces/projects/.agent-work/init-demo-0712/docs/passport/init.md` | PASS |
| 2. Количество строк в диапазоне 60–170 | `118 /root/workspaces/projects/.agent-work/init-demo-0712/docs/passport/init.md` | PASS |
| 3. Заголовков уровня 2 ровно 11 | `11` | PASS |
| 4. Строк с `logging-and-observability` ≥ 1 | `1` | PASS |
| 5. `init-flag check` (код выхода 0) | `STATE=ready` | PASS |
| 6. Последняя строка отчёта | `ИТОГ: PASS` | PASS |
| 7. Окно `init-test` присутствует в сессии `cl` | `bash`<br>`ba-ytDownloader`<br>`init-test`<br>`ba-sanatory`<br>`ba-conf` | PASS |

PASSPORT: PASS
