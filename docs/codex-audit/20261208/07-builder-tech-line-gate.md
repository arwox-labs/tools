## Что сделано

В [tail-guard](/root/workspaces/tools/bin/tail-guard) добавлен отказ `ANSWER-GUARD: technical line` для заданных технических маркеров в обычном режиме. В [tail-guard-test](/root/workspaces/tools/bin/tail-guard-test) добавлены 3 проверки; `--complete` и остальные проверки не менялись.

## Что это значит

Обычный ответ с `Проверка: <путь>` проходит, а строки с `RUNNER` или `atom_sha=` блокируются.

## Итог

**Реализовано.**

- `bin/tail-guard-test`: `12 passed, 0 failed`
- `RUNNER role=builder rc=0`: `ANSWER-GUARD: technical line`, `rc=1`
- Ответ с `Проверка: /root/x.md`: `rc=0`

### Дальнейшие шаги

- Изменены только 2 разрешённых файла.
- Дополнительных действий владельца не требуется.
