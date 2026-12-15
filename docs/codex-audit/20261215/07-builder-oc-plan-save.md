Сохранён [план живого todo-контракта](/root/workspaces/projects/docs/plans/2026-12-15-opencode-live-todo-contract.md) со статусом `ready` и ключом `OPENCODE_SESSION_ID` для варианта B. Перенесены разделы A–E, порядок ответственности и граница хранения. Все 5 команд приёмки совпадают с артефактом побайтно.

- `wc -lc` → `42 9079 /root/workspaces/projects/docs/plans/2026-12-15-opencode-live-todo-contract.md`
- `grep -c '^## '` → `5`
- `grep -c 'Приёмка:'` → `5`

[Отчёт исполнителя](/root/workspaces/tools/docs/codex-audit/20261215/23-builder-oc-plan-save.md) занимает 12 строк. Проверен текст плана. Команды приёмки A–E относятся к последующей реализации.

PASS
