Реализовано. Созданы 2 исполняемых файла:

- [todo-bd-check](/root/workspaces/tools/bin/todo-bd-check) — проверка покрытия; непривязанные пункты дают exit 0.
- [todo-bd-check-test](/root/workspaces/tools/bin/todo-bd-check-test) — 2 заданных случая.

Вывод 3 проверок:

```text
0 failed
rc=0
TODO-BD: items=8 bound=0 unbound=8 missing=1,2,3,4,5,6,7,8
rc=0
1
```

Другие файлы не изменялись. Коммитов, push и записей в Beads не было.

Дальнейшие шаги:
- Передать патч лиду; выбор владельца не требуется.
