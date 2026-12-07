## Что сделано

Изменены только `bin/delegation-audit` и `bin/delegation-audit-test`. Порог записи по умолчанию — `0`, порог shell — `20`. Превышение любого порога даёт `FAIL`; `WARN` возможен только при `write=0` и `shell > max_shell - 10`. Критерии `todos=0` и `parts>50` сохранены.

## Что это значит

Указанная сессия теперь получает `FAIL`: `write=5`, `shell=141`.

## Итог

**Реализовано.** Все проверки прошли:

```text
$ bin/delegation-audit-test
delegation-audit-test: 13/13 ok
exit_code=0

$ bin/delegation-gate-test
delegation-gate-test: 6/6 ok
exit_code=0

$ bin/delegation-audit --session ses_dafdfa7d6ffe5Y06Yxt2LjFoXr
session=ses_dafdfa7d6ffe5Y06Yxt2LjFoXr window=60m parts=483 shell=141 write=5 docs=12 edit=16 codex=5 runner=8 todos=4 verdict=FAIL
exit_code=2
```

### Дальнейшие шаги

- Дополнительных действий не требуется.
- Выбор владельца не требуется.
