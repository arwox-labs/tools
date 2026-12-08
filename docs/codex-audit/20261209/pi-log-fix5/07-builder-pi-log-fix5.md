**Что сделано**

В [project-init-log](/root/workspaces/tools/bin/project-init-log) stdout теперь включает `id`, прочитанный из JSON очереди, при создании и при `E_DUPLICATE`, если id доступен. В [project-init-log-test](/root/workspaces/tools/bin/project-init-log-test) добавлены проверки `bd-test-1` для обоих случаев.

**Что это значит**

Поля `code`, `key`, `outcome` и коды возврата сохранены. Реальная очередь не затрагивалась.

**Итог: реализовано**

- `bash -n` обоих файлов прошёл.
- Тесты: **42 passed, 0 failed**.
- `grep` показал места передачи `id`; `git diff --check` прошёл.

**Дальнейшие шаги**

- Дальнейших действий по этому атому не требуется.
- Выбор владельца не требуется.
