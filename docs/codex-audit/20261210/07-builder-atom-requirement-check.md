Реализовано. Созданы 2 исполняемых файла, зависимости — только python3 stdlib:

- [requirement-check](/root/workspaces/tools/bin/requirement-check)
- [requirement-check-test](/root/workspaces/tools/bin/requirement-check-test)

Автотест:
```text
PASS 4/4
```

3 ручные проверки:
```text
MISSING [R2] два отчёта
RESULT: requirements=2 covered=1
rc=1

RESULT: requirements=2 covered=2
rc=0

MISSING [R1] задача
RESULT: requirements=1 covered=0
rc=1
```

Последняя проверка объединяет повтор маркера и статус `in_progress`. Дополнительно проверены 4 ошибки ввода: каждая возвращает rc=2 и сообщение в stderr.

Дальнейшие шаги:
- Передать результат лиду; выбор владельца не требуется.
