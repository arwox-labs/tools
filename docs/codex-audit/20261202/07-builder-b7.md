Добавил обработку `--help` и `-h` в три разрешённых скрипта. Каждый флаг выводит ровно заданную строку в stdout и завершает работу с кодом 0. Изменения подтверждены в [pm2-inspect](/root/workspaces/tools/bin/pm2-inspect), [s3-traffic-counter](/root/workspaces/tools/bin/s3-traffic-counter) и [safe-revert](/root/workspaces/tools/bin/safe-revert).

Проверки:

- Все шесть вызовов справки завершились с `rc=0` и нужной строкой.
- `bash -n` прошёл для всех трёх файлов.
- `python3 tests/test_agent_tools.py` показал ожидаемые `failures=4`. Остались сбои для `session-janitor`, `session-reader`, `utf8-guard` и `yc-sku-verify`.

Безфлаговое поведение отдельно не запускал, как предписано.
