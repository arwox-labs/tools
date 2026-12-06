# Независимая приёмка пакета «чистый терминал, роли, расход»

Вывод указан в порядке команд задания. Для K4 также приведены обе совпавшие строки crontab.

| критерий | вывод | PROVEN/NOT_PROVEN |
|---|---|---|
| K1 | `PASS` (rc=0)<br>`GREEN-MARKER: маркер готовности запрещён, пиши результат словами` (rc=1) | PROVEN |
| K2 | `1` (rc=0)<br>`1` (rc=0) | PROVEN |
| K3 | `13` (rc=0)<br>`3` (rc=0)<br>(вывод пуст) (rc=0) | PROVEN |
| K4 | `0` (rc=1)<br>`1` (rc=0)<br>`2` (rc=0)<br>`# cost-check-reminder: еженедельная проверка расхода и кэша (владелец 06.12, без самоудаления)`<br>`15 10 * * 1 /root/workspaces/tools/bin/cost-check-reminder >> /root/workspaces/tools/state/cost-check-reminder.log 2>&1` (rc=0) | NOT_PROVEN |
| K5 | `0` (rc=1)<br>`0` (rc=1) | PROVEN |

PASSPORT: FAIL: K4 — grep нашёл 2 строки вместо 1: комментарий и задание с расписанием 15 10 * * 1.
