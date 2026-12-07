**Что сделано**

В [tail-guard](/root/workspaces/tools/bin/tail-guard) добавлен вызов `report-guard` после проверки зелёного маркера. Если исполняемый `report-guard` отсутствует, скрипт печатает `REPORT-GUARD: missing` в stderr и возвращает `1`.

В [contour-check](/root/workspaces/tools/bin/contour-check) добавлен запуск `report-guard-test` рядом с `mcp-check`.

**Что это значит**

Тест `report-guard-test` проходит: `9/9`. Однако указанные примеры 2 и 3 не совпадают с действующими проверками `tail-guard` и правилами `report-guard`: пример 2 заканчивается на `NO-PASSPORT`, а пример 3 отклоняется как закрытый итог с незавершённым шагом. Эти существующие проверки я не менял, как предписано.

**Итог: заблокировано** — ожидаемые результаты проверок 2 и 3 не достигнуты. Дословный вывод:

```text
bash -n /root/workspaces/tools/bin/tail-guard && echo syntax_ok
syntax_ok

printf '## Тема\n\n## Блок 1. Что сделано\n- шаг — факт\n\n## Блок 2. Что это значит для вас\nпольза\n\n## Блок 3. Дальше\n1. действие\n\nИтог: задача открыта' > /tmp/rg1.txt; /root/workspaces/tools/bin/tail-guard /tmp/rg1.txt; echo rc=$?
NO-PASSPORT
rc=1

Тот же текст с «Шагов нет» + закрытым итогом и строкой «Проверка: /root/workspaces/projects/docs/passport/20261207-mcp-tools-audit.md»:
REPORT-GUARD: закрытый итог с остатком работы
rc=1

Текст с «1. действие» и закрытым итогом:
REPORT-GUARD: закрытый итог с остатком работы
rc=1

/root/workspaces/tools/bin/contour-check | tail -1
RESULT: fail=1
```

Полный `contour-check` показывает, что `report-guard-test` проходит, а итоговый `fail=1` вызван проверкой `чистота tools` (`got=4`, `want=0`).

**Дальнейшие шаги**

- Согласовать корректные примеры для проверок 2 и 3 либо изменение их требований.
- Разобрать 4 изменённых файла в рабочем дереве, чтобы `contour-check` мог завершиться с `fail=0`.
