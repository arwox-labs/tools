### Что сделано

В `bin/codex-role` режим запуска берётся из таблицы ролей; `CODEX_SANDBOX` позволяет переопределить его, а несовпадение выводится как `mismatch=1`. В начало промпта read-only ролей добавлена инструкция печатать отчёт в stdout.

В `bin/codex-role-test` заглушка `codex` сохраняет аргументы. Добавлены проверки для `verifier`, `reviewer`, `builder` и переопределения режима. Изменены только [codex-role](/root/workspaces/tools/bin/codex-role) и [codex-role-test](/root/workspaces/tools/bin/codex-role-test).

### Что это значит

Роли чтения запускаются с `-s read-only`; роли записи — с `-s workspace-write`. Настоящий Codex в тестах не запускался.

### Итог

Вердикт: **реализовано**.

```text
$ bin/codex-role-test | tail -1
codex-role-test: 8 passed, 0 failed

$ grep -c 'danger-full-access' bin/codex-role
0

$ bash -n bin/codex-role && echo syntax-ok
syntax-ok
```

### Дальнейшие шаги

- Изменения готовы к проверке лидом; выбор владельца не требуется.
