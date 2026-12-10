# Паспорт приёмки tools: owner-asks gate

Подготовлены `tools/bin/owner-asks` и `tools/bin/owner-asks-test`; сохранённый прогон тестов завершился `PASS 5/5`. Поведение проверено по правилу `[OA-GATE]`: отсутствие реестра возвращает код `2`, закрытые запросы — `0`, открытые запросы и dropped без доказательства — `1`. Источники: `/root/workspaces/tools/docs/codex-audit/20261210/09-verifier-atom-verify-final.md` и `/root/workspaces/tools/docs/passport/20261210-owner-asks-test-run.md`. Длина `owner-asks` в источниках не подтверждена.

| Критерий | Команда | Дословный вывод |
| --- | --- | --- |
| Тесты | `bash /root/workspaces/tools/bin/owner-asks-test` | `PASS 5/5` |
| Синтаксис | `bash -n /root/workspaces/tools/bin/owner-asks; echo rc=$?` | `rc=0` |
| Реестр отсутствует, код `2` | `bash /root/workspaces/tools/bin/owner-asks check --project "$manual_tmp"` | `OWNER-ASKS: open=0 done=0` |
| Закрытые запросы, код `0` | `bash /root/workspaces/tools/bin/owner-asks check --project "$manual_tmp"` | `OWNER-ASKS: open=0 done=2` |
| Открытые запросы, код `1` | `bash /root/workspaces/tools/bin/owner-asks check --project "$manual_tmp"` | `OA-3`<br>`OA-4`<br>`OWNER-ASKS: open=2 done=0` |
| dropped без доказательства, код `1` | `bash /root/workspaces/tools/bin/owner-asks check --project "$manual_tmp"` | `OA-5`<br>`OWNER-ASKS: open=1 done=0` |

PASSPORT: PASS
