## Что сделано

В `bin/project-init-run` убран предел в 5000 элементов: дерево сортируется, для первых 100000 записываются только `path`, `size`, `mtime_ns`; также добавлены `tree_count` и `tree_truncated`. Для Git добавлен `git_diff_sha`, для не-Git каталогов — хеши содержимого подходящих файлов. Исправлены проверки границ путей и обработка malformed `root`.

В `bin/project-init-run-test` добавлены проверки большого дерева, изменения содержимого с сохранением размера и mtime, а также некорректного прежнего предложения.

## Что это значит

Реальный обход `ytDownloader` записал **9655 из 9655** элементов, `tree_truncated=false`.

## Итог

**Реализовано.** Изменены только 2 целевых файла. Проверки:

- `bash -n bin/project-init-run` — rc 0.
- `bin/project-init-run-test 2>&1 | tail -1` — `26 passed, 0 failed`.
- Dry-run `ytDownloader` — `PROJECT-INIT mode=DRY-RUN verdict=NEEDS class=EXISTING`, `PASSPORT: PASS`, rc 0.
- Повторный dry-run — `REUSED from=dryrun-20261208T192411Z`, rc 0.

### Дальнейшие шаги

- Патч готов к передаче лиду; дополнительных действий владельца не требуется.
