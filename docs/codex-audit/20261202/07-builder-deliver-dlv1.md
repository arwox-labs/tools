Изменил только три разрешённых файла: добавил [deliver.sh](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/deliver.sh), документ [release-flow](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/2026-12-02-release-flow.md) и одну строку в [TIMELINE.md](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/TIMELINE.md).

Проверки:

- `bash -n bin/deliver.sh` — завершилась успешно, вывода нет.
- `bash bin/deliver.sh 2>&1 | tail -5` → `REFUSED: not on main`. Текущая ветка не `main`; я не переключал её из-за прямого запрета на `git checkout`. Поэтому шаги выкладки и требуемые строки `STEP …` / `DELIVERED` не проверены.
- `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`
- `git diff --check` — завершилась успешно, вывода нет.

✅ Команда выкладки и инструкция добавлены — владелец может запустить `bash bin/deliver.sh` на ветке `main`.  
Доказательство: `bash bin/deliver.sh 2>&1 | tail -5` → `REFUSED: not on main`; полная выкладка не подтверждена.
