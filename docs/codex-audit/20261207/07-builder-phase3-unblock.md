## Что сделано

Изменены только `bin/todo-gate` и `bin/todo-gate-test`. При первой блокировке gate печатает строку `UNBLOCK:` и сохраняет marker для сессии и условия. При повторе того же условия gate выводит `GATE[pre-commit]: warn repeat` и завершается с кодом `0`. Когда блокирующее условие исчезает, marker удаляется. Исключение finalizer сохранено.

## Что это значит

Проверки прошли:

- `bin/todo-gate-test | tail -1` → `todo-gate-test: 14/14 ok`
- `grep -c 'UNBLOCK:' bin/todo-gate` → `1`
- `grep -c 'warn repeat' bin/todo-gate` → `1`

## Итог

**реализовано**

### Дальнейшие шаги

- Патч готов; атомы и Git не трогал.
- Выбор владельца не требуется.
