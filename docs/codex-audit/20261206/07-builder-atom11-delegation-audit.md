заблокировано: скрипты созданы, но тест не прошёл — `delegation-audit-test: 8/9 ok`.

Сделано: [delegation-audit](/root/workspaces/tools/bin/delegation-audit) считает `codex` по фактическому пути `$.state.input.command` и заданному `$.input.command`; на live-сессии обнаружено 98 вызовов `codex-role`.
Сделано: [delegation-audit-test](/root/workspaces/tools/bin/delegation-audit-test) проверяет все 3 вердикта, live-сессию, JSON и код 3 для отсутствующей сессии.
Не сделано: исправление ошибочного WARN-сценария. `codex-role` отказал: «артефакты не в /tmp, а в tools/docs»; создание атома в `tools/docs` нарушило бы ограничение на 2 файла.
Проверки: текстовый вывод — `WARN`; JSON разбирается; тест — `8/9 ok`. Временный атом удалён через `safe-delete`.
