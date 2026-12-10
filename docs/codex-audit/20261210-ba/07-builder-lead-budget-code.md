Реализовано в 3 разрешённых файлах:

- `delegation-audit`: добавлен `shell_budgeted`; превышение возвращает `FAIL`.
- `delegation-audit-test`: обновлён pin, добавлены 3 сценария; обеспечен запуск через Bash.
- `delegation-gate`: добавлено исключение по `DELEGATION-EXEMPT: ` с сообщением `GATE: exempt delegation`.

Проверки: audit-test — 31/31, rc=0; gate-test — 6/6, rc=0. Указанная сессия: `shell_budgeted=111`, `FAIL`, rc=2.

Коммит и паспорт не создавались.

Дальнейшие шаги:
- Передать патч лиду для независимой проверки; выбор владельца не требуется.
