Создан [DELEGATION-CANON.md](/root/workspaces/projects/docs/DELEGATION-CANON.md).

Проверки:

1. `wc -l /root/workspaces/projects/docs/DELEGATION-CANON.md` → `76` (целевой диапазон 60–75 не достигнут на 1 строку; потолок 80 соблюдён).
2. `grep -c '^## ' …` → `9`.
3. `grep -n 'rc=29\|97,0\|4,8 млн' …` → все три шаблона найдены.
4. `sed -n '1,12p' …` → заголовок и таблица с заданными ролями.
5. `git -C /root/workspaces/projects status --porcelain` → целевой файл и уже существовавшее изменение `.codex/config.toml`. Только целевого файла в статусе нет; чужое изменение не затрагивал.
