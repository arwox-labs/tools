**PASS — все 5 критериев совпали с ожиданиями.**

| Пункт | Команда | rc | Цитата или замер |
|---|---|---|---|
| 1 | `printf 'обычный ответ без хвостов' \| /root/workspaces/tools/bin/tail-guard -` | `0` | stdout пуст, `0` байт |
| 2 | `set -o pipefail; /root/workspaces/tools/bin/report-guard-test --emit-open 40 \| /root/workspaces/tools/bin/tail-guard -` | Участники `0/1`, конвейер `1` | stderr ровно `ANSWER-GUARD: repeat-line count=8` и завершающий LF, всего `34` байта |
| 3 | `/root/workspaces/tools/bin/report-guard-test` | `0` | Последняя строка stdout — `PASS 14/14` |
| 4 | `/root/workspaces/tools/bin/answer-guard-test` | `0` | Последняя строка stdout — `PASS 15/15` |
| 5 | `grep -n report-guard /root/workspaces/tools/bin/tail-guard; echo rc=$?` | `grep` — `1`, `echo` — `0` | Вывод `grep` пуст. Единственная строка от `echo` — `rc=1` |

**Дальнейшие шаги**

- Лид переносит строку ниже в паспорт. Решение владельца не требуется.

PASSPORT: PASS
