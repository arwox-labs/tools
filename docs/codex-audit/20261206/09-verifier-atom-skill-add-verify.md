| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| 1. `skill-add-test` · rc=0 | `skill-add-test: 3/3 ok` | PASS |
| 2 и 3. `search pytest` и `search zzzzz-none-skill` · у каждой rc=1, вывод совпал | `npm error code EROFS`<br>`npm error syscall open`<br>`npm error path /root/.npm/_cacache/tmp/***`<br>`npm error errno EROFS`<br>`npm error rofs Invalid response body while trying to fetch https://registry.npmjs.org/@agentskill.sh%2fcli: EROFS: read-only file system, open '/root/.npm/_cacache/tmp/***'`<br>`npm error rofs Often virtualized file systems, or other file systems that don't support symlinks, give this error.`<br>`npm error Log files were not written due to an error writing to the directory: /root/.npm/_logs`<br>``npm error You can rerun the command with `--loglevel=verbose` to see the logs in your terminal`` | FAIL / FAIL |
| 4. `grep -c 'min_security'` · ожидалось `0` | `2` | FAIL |
| 4. Чтение `skill-policy.json` | `min_security 70`<br>`max_age_days 180` | PASS |
| 5. Контракт инициализации · строки `search` и `gate` | ``50:2. Источник — живой каталог, без статичного списка: `tools/bin/skill-add search <запрос>`. Политика отбора в `tools/config/skill-policy.json`: `securityScore` не ниже 70, качество не ниже 50, обновление не старше 180 дней. Заброшенные и слабые скиллы отсекаются автоматически, список не устаревает.``<br>``51:3. Шлюз до установки: `tools/bin/skill-add gate <каталог>` — gitleaks и локальные правила на сеть, запуск процессов, удаление и чтение хранилищ ключей; любая находка останавливает установку. Хеш дерева фиксируется в выводе `sha256=`.`` | PASS |
| 6. `projects` · число строк `git status --porcelain` | `0` | PASS |
| 6. `projects` · `origin/main...HEAD` | `0	0` | PASS |
| 6. `tools` · число строк `git status --porcelain` | `2` | FAIL |
| 6. `tools` · `origin/main...HEAD` | `0	0` | PASS |

PASSPORT: FAIL: обе команды поиска завершились с EROFS и rc=1, `grep` нашёл `min_security` в 2 строках, а `git status --porcelain` в `tools` выдал 2 строки.
