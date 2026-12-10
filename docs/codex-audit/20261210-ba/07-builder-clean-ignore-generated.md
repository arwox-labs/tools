Патч реализован в [github-clean](/root/workspaces/tools/bin/github-clean) и [github-clean-test](/root/workspaces/tools/bin/github-clean-test). Добавлены фильтр generated-путей, вывод `IGNORED` и 2 тестовых случая. Коммит не создан.

Проверки:

- 2 новых случая прошли.
- Полный тест: `31/34 ok`, `3 failed`, `rc=1`. Сбои — прежние проверки `todo-gate` и `delegation-gate`.
- Запуск с `--dry-run`: `RESULT`, `rc=0`, без сбоя. Обычный запуск не выполнен из-за его автоматических commit/push.
- `bash -n` и `git diff --check` прошли.

Вердикт: **заблокировано по полной приёмке**; патч подготовлен.

Дальнейшие шаги:
- Лиду разобрать 3 сбоя вне текущего атома; выбор владельца не требуется.
