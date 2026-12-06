### Что сделано

Создан исполняемый [project-inventory](/root/workspaces/tools/bin/project-inventory). Он выводит Markdown или JSON, поддерживает `--write` и встроенный `--self-test`.

### Что это значит

Обходит только каталоги 1-го уровня и проверяет корневые маркеры. `git_remote` всегда равен `null`: запрет Git и чтения `.git/config` не позволяет получить URL.

### Итог

- Затронут файл: `/root/workspaces/tools/bin/project-inventory`.
- Проверка: `--self-test` — `project-inventory: 3/3 ok`, код `0`.
- Статус: **реализовано**.

### Дальнейшие шаги

- Дальнейших действий нет; выбор владельца не требуется.
