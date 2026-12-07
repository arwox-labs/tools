## Что сделано

Изменены только [github-clean](/root/workspaces/tools/bin/github-clean) и [github-clean-test](/root/workspaces/tools/bin/github-clean-test). Sweeper очищает унаследованные переменные сессии, передаёт флаги обхода gate-хукам и сообщает `commit-blocked` с первой строкой gate из вывода коммита. Тест добавляет сценарий sweep с `OPENCODE_SESSION_ID=fake` и проверки обоих skip-флагов.

## Проверки

- `bin/github-clean-test` → `14/16 ok`, `rc=1`: commit в сессии проходит; проверки ожидаемых skip-сообщений не проходят.
- `bin/todo-gate-test` → `6/6 ok`, `rc=0`.
- `bin/delegation-gate-test` → `6/6 ok`, `rc=0`.

## Итог

**заблокировано**: `todo-gate` и `delegation-gate` не реализуют требуемую поддержку skip-переменных. Изменять эти файлы запрещено заданным списком «только» 2 файла, поэтому новые проверки skip-сообщений завершаются ошибкой.

### Дальнейшие шаги

- Разрешить правки `bin/todo-gate` и `bin/delegation-gate`, чтобы добавить skip-поведение и довести проверки до успеха.
