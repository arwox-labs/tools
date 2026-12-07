## Что сделано

Изменены только 4 разрешённых файла: [tail-guard](/root/workspaces/tools/bin/tail-guard), [answer-guard](/root/workspaces/tools/bin/answer-guard), [answer-guard-test](/root/workspaces/tools/bin/answer-guard-test) и [report-guard-test](/root/workspaces/tools/bin/report-guard-test).

Добавлены режим `--complete`, проверка числительных в прозе и тесты для числительных и 4 исходов проверки завершённости.

## Проверки

```text
PASS 18/18
PASS 18/18
WORK: OPEN: passport missing
rc=1
```

Первый результат — `answer-guard-test`, второй — `report-guard-test`. В третьей проверке указанный файл паспорта отсутствует, поэтому режим корректно вернул `OPEN`.

## Итог

Реализовано. Изменения не коммитил.

### Дальнейшие шаги

- Лид может принять патч и учесть результат третьей проверки.
