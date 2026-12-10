Реализовано.

Созданы 2 исполняемых файла:

- [bd-close-checked](/root/workspaces/tools/bin/bd-close-checked)
- [bd-close-checked-test](/root/workspaces/tools/bin/bd-close-checked-test)

Вывод проверок:

```text
0 failed
rc=0

REFUSED: evidence required
rc=2

grep: 3
```

`dcfg-cxier` до и после проверки имеет статус `CLOSED`. При чтении `bd` сообщил предупреждение о недоступной записи gate-lock; чтение выполнено. Проверка `bash -n` прошла.

Конфигурация и задачи не изменялись. Коммитов и push нет.

Дальнейшие шаги:

- Передать патч лиду для проверки; выбор владельца не требуется.
