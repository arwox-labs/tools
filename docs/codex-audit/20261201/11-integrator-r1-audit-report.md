Создан [audit-20261201-anomalies.md](/root/workspaces/tools/docs/audit-20261201-anomalies.md). В отчёте 58 строк, `grep -c 'Permission denied: shell'` вернул 2.

Проверка `git status --porcelain docs/` показала целевой файл и ещё шесть уже присутствующих незакоммиченных файлов в `docs/codex-audit/20261201/`. Их я не менял. Заявление о том, что `git switch` проходит, источники не подтверждают: в файле с отказами есть отказ для команды с `git switch`, поэтому это отмечено в отчёте как неподтверждённое.
