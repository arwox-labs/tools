**Итог — PASS.** Все 7 проверок запущены лично 07.12.2026 и прошли. По условиям роли файл паспорта записывает лид.

| № | Критерий | Фактический вывод | Вердикт |
|---|---|---|---|
| 1 | Тесты `task-block` | `RESULT: 7 passed, 0 failed` | PASS |
| 2 | Тесты `todo-gate` | `todo-gate-test: 14/14 ok` | PASS |
| 3 | Тесты `intake-card` | `ℹ pass 4`<br>`ℹ fail 0` | PASS |
| 4 | Симлинк плагина | `lrwxrwxrwx 1 root root 51 Dec  7 17:16 /root/.config/opencode/plugins/intake-card -> /root/workspaces/tools/opencode-plugins/intake-card` | PASS |
| 5 | Не менее 2 строк с `task-block` в `AGENTS.md` | `2` | PASS |
| 6 | Подсказка разблокировки и код возврата | `UNBLOCK: task-block new --session test-none --goal "<goal>"`<br>`rc=1` | PASS |
| 7 | Чистота вне `docs/codex-audit` и расхождение с `origin/main` | `projects` вывел `0` и `0	0`.<br>`tools` вывел `0` и `0	0`. | PASS |

**Дальнейшие шаги**

- Лиду перенести отчёт в `/root/workspaces/projects/docs/passport/20261207-task-block-intake.md` и завершить файл строкой ниже. Решение владельца не требуется.

PASSPORT: PASS
