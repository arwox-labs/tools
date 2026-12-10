Реализовано. Изменены только:

- [delegation-gate](/root/workspaces/tools/bin/delegation-gate): сначала проверяет COMMIT_EDITMSG, затем HEAD. Требуется отдельная строка с непустым значением трейлера.
- [delegation-gate-test](/root/workspaces/tools/bin/delegation-gate-test): добавлены 2 случая, включая отказ для подстроки в тексте и пустого трейлера.

Вывод 3 проверок:

```text
delegation-gate-test: 8/8 ok
rc=0

delegation-audit-test: 36 passed, 0 failed
rc=0

GATE: exempt delegation
rc=0
GATE: block delegation audit failed
rc=1
```

`--warn-only` и `DELEGATION_GATE_AUDIT` сохранены. Коммит и push не выполнялись.

Дальнейшие шаги:
- Передать патч лиду для проверки; выбор владельца не требуется.
