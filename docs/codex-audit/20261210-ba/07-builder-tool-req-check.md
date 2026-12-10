Реализовано. Созданы исполняемые файлы:

- [requirement-check](/root/workspaces/tools/bin/requirement-check) — проверяет маркеры по последнему состоянию todos, БД открывает только для чтения.
- [requirement-check-test](/root/workspaces/tools/bin/requirement-check-test) — `2 passed, 0 failed`, `rc=0`.

Проверка указанной сессии: `markers=1 covered=0 missing=R1`, `rc=1` — соответствует контракту.

Другие файлы не изменены, коммит не создан.

Дальнейшие шаги:
- Передать патч лиду; действий владельца не требуется.
