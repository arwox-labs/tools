# Приёмка раннера команд

Рабочий каталог — `/root/workspaces/tools`. Кавычки в записи `""` обозначают пустой вывод.

| проверка | вывод | PROVEN/NOT_PROVEN |
|---|---|---|
| K12. Последняя строка теста | <code>PASS</code><br>Тест rc=0, tail rc=0, конвейер rc=0. | PROVEN |
| K13. Синтаксис обоих скриптов | `""`<br>Обе команды bash -n завершились с rc=0. | PROVEN |
| K13. Справка acceptance-run | <code>Usage: acceptance-run &lt;atom.md&gt; --project &lt;dir&gt;</code><br>rc=0 | PROVEN |
| K14. Полный вывод теста | <code>REFUSED: rm -rf /tmp/x</code><br><code>ACCEPTANCE pass=1 fail=1 log=/tmp/tmp.nmwZoDBnvt/project/state/acceptance/20261206-f4a45e9e.log</code><br><code>PASS</code><br>Тест rc=0. | PROVEN |
| K14. Число строк по заданному шаблону grep -c | <code>2</code><br>rc=0 | PROVEN |
| K15. wt-create без аргументов | <code>Usage: wt-create &lt;repo-dir&gt; &lt;name&gt;</code><br>rc=2 | PROVEN |

PASSPORT: PASS
