### Что сделано

Изменены только [delegation-audit](/root/workspaces/tools/bin/delegation-audit) и [delegation-audit-test](/root/workspaces/tools/bin/delegation-audit-test): заданы новые пороги, обновлены правила FAIL/WARN и добавлены 3 теста.

### Что это значит

Все проверки прошли:

- `delegation-audit-test`: `13/13 ok`
- `delegation-gate-test`: `6/6 ok`
- Для указанной сессии: `WARN: lead over budget (write=2 shell=118 codex=21) — delegate next atom`

### Итог

**реализовано**. Коммитов и других файловых правок не делал.

### Дальнейшие шаги

- Изменения готовы к проверке лидом; выбор владельца не требуется.
