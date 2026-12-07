Шаг 1 — `mkdir -p /root/workspaces/projects/.agent-work/init-demo-0712 && ls -A /root/workspaces/projects/.agent-work/init-demo-0712`
Вывод `ls -A`: (пустой вывод)

Шаг 2 — `cd /root/workspaces/projects/.agent-work/init-demo-0712 && /root/workspaces/tools/bin/init-flag check .`
Вывод:
STATE=missing

Шаг 3 — `/root/workspaces/tools/bin/init-flag write . --contract 1 --stack node.js`
Вывод:
STATE=ready

Шаг 4 — паспорт не создан: явный запрет задания «не пиши паспорт» конфликтует с требованием создать его; разделов 11 нет.

Шаг 5 — повторный `init-flag check .`:
STATE=ready
`sha256sum docs/passport/init.md`: не выполнено, файла нет; повтор шага 4 запрещён тем же ограничением.

Шаг 6 — `find . -type f | sort`:
./.agent/init.json
`wc -l docs/passport/init.md`: не выполнено, файла нет.

Проверки аудита: STATE=ready count 3 (≥1); итоговая строка count 1 (=1).
Примечание: ссылка на `docs/agent-rules/workspace/preparation-delivery.md` отсутствует.
ИТОГ: FAIL: запрет записи паспорта конфликтует с шагом 4
