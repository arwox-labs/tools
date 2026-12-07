Что сделано: в [plugin.test.js](/root/workspaces/tools/opencode-plugins/todo-gate/plugin.test.js:143) заменил 1 старый тест на 2: shell блокируется без todo-листа и разрешается при пункте `in_progress`. Изменён только разрешённый файл.

Проверки:

```text
ℹ pass 24
ℹ fail 0
todo-gate-test: 6/6 ok
```

`git diff --check` прошёл. Вердикт: **реализовано**.

Дальнейшие шаги

- Изменение готово к передаче лиду.
- Выбор владельца не требуется.
