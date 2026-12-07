### Что сделано

Созданы [report-guard](/root/workspaces/tools/bin/report-guard) и [report-guard-test](/root/workspaces/tools/bin/report-guard-test), оба файла исполняемые. Изменены только эти 2 файла.

### Что это значит для вас

Проверка отклоняет конфликт «закрыто + шаги» и остальные заданные некорректные отчёты.

### Итог

**Реализовано.**

Дословный вывод проверок:

```text
$ bash -n /root/workspaces/tools/bin/report-guard-test && echo syntax_ok
syntax_ok

$ /root/workspaces/tools/bin/report-guard-test; echo rc=$?
ok closed report
ok open report 1 step
ok open report 2 steps
ok open report 3 steps
ok closed with remaining step
ok open with no steps
ok open with empty block 3
ok line after final
ok plain discussion
report-guard-test: 9/9 ok
rc=0

$ printf 'Итог: задача открыта\n' | /root/workspaces/tools/bin/report-guard; echo rc=$?
REPORT-GUARD: нет «Блок 1. Что сделано»
rc=1
```

### Дальнейшие шаги

- Дальнейшая техническая работа не требуется.
- Атом не найден в доступном `bd list`; состояние атома не менялось.
