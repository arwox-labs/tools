Реализовано. Изменены только `tools/bin/todo-bd-check` и `tools/bin/todo-bd-check-test`.

Добавлены `--strict`, `TODO_BD_STRICT=1` и тест строгого режима. Обновлены справка и заголовок. 2 существующих случая проходят.

Вывод 3 проверок:

```text
0 failed
rc=0
```

```text
TODO-BD: items=5 bound=3 unbound=2 missing=4,5
rc=0
```

```text
TODO-BD: items=5 bound=3 unbound=2 missing=4,5
rc=1
```

Коммит, push и паспорт не создавались.

Дальнейшие шаги:
- Передать патч лиду для независимой проверки; выбор владельца не требуется.
