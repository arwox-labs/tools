Реализовано в 2 файлах:

- [delegation-gate](/root/workspaces/tools/bin/delegation-gate): JSON через `jq`, текстовый fallback, пропуск превышения бюджета при `write_repo=0` и `codex>0`. Exempt и `--warn-only` сохранены.
- [delegation-gate-test](/root/workspaces/tools/bin/delegation-gate-test): добавлены 3 заданных случая.

Вывод проверок:

```text
delegation-gate-test: 11/11 ok
rc=0
delegation-audit-test: 42 passed, 0 failed
rc=0
```

Реальная сессия сейчас содержит `write_repo=0`, `codex=23`, `shell_budgeted=115`, `verdict=FAIL`; audit вернул `rc=2`. Gate на stub с этими данными:

```text
GATE: pass over-budget (shell_budgeted=115 codex=23): delegate next atom
gate_rc=0
```

Дополнительно без `jq`: `11/11 ok`, `rc=0`. Коммит не выполнялся.

Дальнейшие шаги:
- Передать патч лиду для проверки; выбор владельца не требуется.
