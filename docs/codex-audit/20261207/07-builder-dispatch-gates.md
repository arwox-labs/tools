## Что сделано

В `git-hooks/dispatch` добавлены вызовы `todo-gate` и `delegation-gate` в ветке `pre-commit`, сразу после `commit-gate`.

Создан исполняемый тест `git-hooks/dispatch-test`: он проверяет, что незавершённая задача блокирует коммит, а завершённая позволяет его выполнить. Для временного репозитория тест задаёт пустую область действия `commit-gate`.

## Что это значит

Изменены только [dispatch](/root/workspaces/tools/git-hooks/dispatch) и [dispatch-test](/root/workspaces/tools/git-hooks/dispatch-test).

## Итог

**Вердикт: реализовано.**

- `bash -n git-hooks/dispatch` → `syntax-ok`
- `bash git-hooks/dispatch-test 2>&1 | tail -1` → `dispatch-test: 2 passed, 0 failed`
- `grep -c 'todo-gate\|delegation-gate' git-hooks/dispatch` → `2`

### Дальнейшие шаги

- Дальнейших действий с моей стороны нет.
- Выбор владельца не требуется.
