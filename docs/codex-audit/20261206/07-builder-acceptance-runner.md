**Вердикт: реализовано.** Добавлены три запрошенных файла:

- [acceptance-run](/root/workspaces/tools/bin/acceptance-run)
- [wt-create](/root/workspaces/tools/bin/wt-create)
- [acceptance-run-test.sh](/root/workspaces/tools/scripts/tests/acceptance-run-test.sh)

Проверки прошли: тест вывел `PASS`, синтаксическая проверка вернула `rc=0`, `--help` напечатал использование и вернул `rc=0`. Вывод проверок сохранён в `/tmp/builder-acceptance-artifact.txt`.

Учёл конфликт кодов выхода: тест требует `1` для набора `true`, `false`, `rm`, а контракт — `2` при отказе. Опасная команда пропускается; при наличии ошибки безопасной команды итоговый код — `1`, а если отказ — единственная проблема, код — `2`.

Раннер выполняет `bash -lc` с `timeout 120` в окружении вызывающего процесса. Чтобы команды выполнялись вне песочницы Codex, сам `acceptance-run` нужно вызывать из доступного хостового окружения.
