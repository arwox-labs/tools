**Что сделано**

Обновлены только [SKILL.md](/root/.agents/skills/project-init/SKILL.md) до версии `4.3` и [PROJECT-INIT-EXTENDING.md](/root/workspaces/tools/docs/PROJECT-INIT-EXTENDING.md). В skill собраны точные поля `report.md` и `proposal.json`, описаны ранний отказ `mkdir` и следующее действие при `STATE=resync`: `init-flag write . --contract 1 --stack <confirmed>`, затем повторная проверка. В extension описаны коды checker, поведение portfolio и потребители лимитов с локальными дублями и номерами строк.

**Что это значит**

Версия `1` подтверждена планом контракта. Утверждения о поведении сверены с runner и checker.

**Итог: реализовано**

- Проверка версии вывела `5: version: "4.3"`.
- Проверка `resync` вывела `1`.
- Проверка portfolio нашла `complete:false` и код `5`.
- `project-init-test`: `40 passed, 0 failed`.
- `project-init-run-test`: `32 passed, 0 failed`.
- `project-init-log-test`: `53 passed, 0 failed`.
- `init-flag-test`: `15/15 ok`.

**Дальнейшие шаги**

- Дальнейших действий в рамках атома нет; выбор владельца не требуется.
