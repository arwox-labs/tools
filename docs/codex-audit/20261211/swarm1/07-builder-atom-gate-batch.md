### Что сделано

Добавлен сканер [batch-guard.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/batch-guard.php) и baseline [batch-baseline.txt](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/batch-baseline.txt) с измеренными для tracked файлов значениями: `B24Client.php 1`, `BookingRegistry.php 3`, `SyncEngine.php 31`. В [check.sh](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/check.sh) обновлена нумерация шагов и добавлен шаг 18 перед блоком результатов.

Сканер также проверяет обычные untracked PHP-файлы в `src/`, чтобы заданный probe обнаруживался до добавления в Git.

### Проверки

- `php bin/batch-guard.php`: `BATCH-GUARD: ok base=3`, `rc=0`.
- Probe с `->call(`: `BATCH-GUARD: new=1`, `rc=1`; временный файл удалён.
- `grep -c 'batch guard' bin/check.sh`: `1`.
- `git diff --check`: ошибок нет.

### Итог

**Реализовано.** Изменены только 3 разрешённых файла; `src/` после проверки чист. Полный `bin/check.sh` не запускался.
