## Что сделано

В [index.test.js](/root/workspaces/tools/opencode-plugins/todo-gate/index.test.js) переименованы 2 shell-кейса в названия из задания. В файле 4 теста; helper для read agents в нём отсутствует.

## Что это значит

Весь набор содержит устаревший кейс `gate: shell stays open (delegation/read agents not bricked)` в `plugin.test.js`. Он разрешает shell без списка и падает с `GATE[session]:`. Этот файл не входит в разрешённый список, поэтому исправить его, не выходя за границы атома, нельзя.

Проверки:

```text
node --test: tests 23, pass 22, fail 1
bin/todo-gate-test: 6/6 ok
```

## Итог

**заблокировано** — разрешённый файл обновлён, но заданная проверка `node --test` остаётся красной из-за кейса в `plugin.test.js`.

### Дальнейшие шаги

- Для зелёного набора нужно разрешить правку `plugin.test.js`.
- В `index.test.js` изменений вне переименования кейсов нет.
