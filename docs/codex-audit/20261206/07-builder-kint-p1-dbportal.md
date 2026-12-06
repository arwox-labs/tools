KINT не затрагивался. Вердикт: **заблокировано** — изменение реализовано, но полный гейт не прошёл из-за текущей ветки `main`.

Изменены только разрешённые файлы:

- [Config.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/Config.php) — `%portal%` заменяется первыми 8 символами SHA-256 активного вебхука; `DB_PATH` без метки возвращается как прежде.
- [test_cli.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_cli.php) — добавлена проверка замены метки.
- [CONFIGURATION.md](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/CONFIGURATION.md) — описан выбор отдельной базы на портал и возможность отката.

Проверки:

- `php tests/test_cli.php` → код `0`; вывод содержит `[PASS] Config portal DB path replaces %portal% with 8-character webhook fingerprint`.
- `bash bin/check.sh` → `GATE: FAILED`: размер набора тестов — `9000` строк (в норме), остальные проверки прошли; единственный отказ — `committing directly on main (branch + PR required)`.
- `grep -c "%portal%" src/Config.php` → `2`; `grep -c "%portal%" docs/CONFIGURATION.md` → `1`.
- `git status --short` показал изменения только в 3 разрешённых файлах. Коммитов и Git-операций не выполнял.

✅ Изменение можно проверить запуском `php tests/test_cli.php` без терминала — проверка входит в набор тестов проекта.  
Доказательство: `php tests/test_cli.php` → `CLI number...` и `[PASS] Config portal DB path replaces %portal% with 8-character webhook fingerprint`; код завершения `0`.  
⚪ Полный гейт проверяет агент, потому что он также проверяет состояние Git-ветки.
