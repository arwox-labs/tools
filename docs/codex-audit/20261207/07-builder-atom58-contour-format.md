Изменён только [bin/contour-check](/root/workspaces/tools/bin/contour-check): старая проверка заменена 7 проверками утверждённого формата.

Проверки дословно:

```text
bash -n /root/workspaces/tools/bin/contour-check && echo syntax_ok
syntax_ok

/root/workspaces/tools/bin/contour-check | tail -1
RESULT: fail=1

grep -c 'формат-блок-1' /root/workspaces/tools/bin/contour-check
1
```

**Вердикт: заблокировано.** Проверки формата проходят, но сводная проверка не даёт `fail=0`: обнаружен посторонний сбой `чистота tools got=1 want=0`. Строки этой проверки не менял. Условие провала по `contour-check` не выполнено.
