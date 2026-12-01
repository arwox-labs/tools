Изменил пороги и обновил self-test. Создал [документ контрольной точки](/root/workspaces/tools/docs/COST-CONTROL-POINT-20261201.md) — 60 строк.

Проверки:

- `alibaba-cost-check` → `input=2755807`, `hit=98.2`, `verdict=PASS`.
- `alibaba-cost-check-test` → 15 проверок `PASS`, `rc=0`.
- `bash -n` для обоих скриптов → `rc=0`.
- `wc -l` документа → `60`.

Все три целевых файла отображаются в `git status` как untracked; коммитов и других файлов не менял.
