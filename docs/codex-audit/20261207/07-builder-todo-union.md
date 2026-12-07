Вердикт: **заблокировано** — правка внесена, но обязательная проверка `node --test` остаётся красной из-за существующего теста, который противоречит новому правилу.

Изменены только разрешённые файлы:

- [detect.js](/root/workspaces/tools/opencode-plugins/todo-gate/detect.js): добавлена `openItems`, `openTodos` сохранён как совместимый вызов.
- [index.test.js](/root/workspaces/tools/opencode-plugins/todo-gate/index.test.js): добавлены 4 проверки.
- [tail-guard](/root/workspaces/tools/bin/tail-guard): обработка истории снимков обновлена.

Проверки:

- `node --test 2>&1 | grep -E 'ℹ (pass|fail)'` в `todo-gate`: `pass 29`, `fail 1`. Падает тест из неразрешённого файла `detect.test.js`: «openTodos reads the LAST todowrite part, not an earlier one» ожидает, что прежний открытый пункт исчезнет после нового снимка. Это прямо расходится с заданным правилом сохранять пункт, пока не появится его явное закрытие.
- `bin/todo-gate-test | tail -1`: `todo-gate-test: 14/14 ok`
- `bin/report-guard-test | tail -1`: `PASS 20/20`

**Дальнейшие шаги**

- Требуется привести конфликтующий тест в соответствие с новым правилом; файл `detect.test.js` не входит в разрешённый список.
- Изменения не коммитил.
