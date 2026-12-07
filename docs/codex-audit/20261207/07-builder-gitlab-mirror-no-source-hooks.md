## Что сделано

В [bin/code-archive](/root/workspaces/tools/bin/code-archive:52) добавлена переменная `CA_PUSH_HOOKS_DIR`, каталог создаётся при старте, а `run_gl_push` передаёт `-c core.hooksPath="$CA_PUSH_HOOKS_DIR"` для push в GitLab. Другие файлы не затронуты.

## Проверки

- `bash -n bin/code-archive` — rc=0.
- `grep -n 'CA_PUSH_HOOKS_DIR' bin/code-archive` — объявление и использование найдены.
- `grep -n 'push --force\|--force' bin/code-archive` — совпадений нет.
- Diff содержит только запрошенные 3 изменения.

## Итог

**Реализовано.** Полный прогон и сценарий non-fast-forward не запускались; существующую обработку отказов в `gl_push` не менял.

### Дальнейшие шаги

- Патч готов к передаче лиду.
- Выбор владельца не требуется.
