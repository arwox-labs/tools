Реализовано в [project-init-run](/root/workspaces/tools/bin/project-init-run:4): проверка исходных аргументов выполняется до любых действий с проектом. Отказ содержит JSON, команду `project-init-log "$CARD"` и указание сохранить карточку вне проекта.

Вывод 3 проверок:

```text
Статус до: 2
stderr: {"code":"E_LOG_CARD_REQUIRED","source":"Build CARD from the current project run's observed command, exit status and relevant output or verified file:line evidence. Build the card using schema and save CARD outside the project in writable scratch space.","schema":"/root/.agents/skills/project-init/references/log-card.md","next":"/root/workspaces/tools/bin/project-init-log \"$CARD\""}
rc=2
Статус после: 2
project-init-run-test: 32 passed, 0 failed
rc=0
```

Дополнительно проверено сохранение прежних ошибок аргументов для 5 вариантов. Изменён только разрешённый файл; паспорт и коммит не создавались.

**Дальнейшие шаги**

- Передать патч лиду для независимой проверки; выбор владельца не требуется.
