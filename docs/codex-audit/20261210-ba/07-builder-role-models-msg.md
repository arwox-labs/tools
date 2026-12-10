Реализовано. Изменён только [bin/role-models-check](/root/workspaces/tools/bin/role-models-check:5): проверка файлов уже предшествовала расчёту drift; исправлено сообщение при отсутствии файла.

Проверка 1:
```text
ROLE-MODELS: files=2 drift=0
rc=0
```

Проверка 2:
```text
ROLE-MODELS: missing /tmp/tmp.y71cvhVkMX/absent.md
rc=2
```

При `rc=2` строка `drift=0` отсутствует. Git-команды не выполнялись.

Дальнейшие шаги:
- Передать результат лиду; выбор владельца не требуется.
