## Что сделано

`demoPartyType()` теперь распознаёт группы с `ПРЕДПРИЯТ` без учёта регистра кириллицы и возвращает `Предприятие`. Добавлены проверки для 3 известных групп, пустой строки и неизвестной группы.

Затронуты только разрешённые файлы: [demo/lib.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/demo/lib.php:700) и [tests/test_demo.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_demo.php:1496).

## Проверки

- `bash bin/check.sh` — `GATE: PASS`, rc=0.
- `php tests/test_demo.php` — `510 passed, 0 failed, 35 skipped`, rc=0.
- `git diff --stat` — 2 файла, 36 вставок.

**Вердикт: реализовано.**

### Дальнейшие шаги

- Изменения готовы к передаче лиду.
- От владельца выбор не требуется.
