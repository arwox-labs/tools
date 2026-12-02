RESULT: FAIL

1. `php tests/test_sync.php 2>&1 | tail -6` — exit 255 with `pipefail`; output ends at a fatal error in `PDO->exec()` at `src/Store.php:82`. The requested tail omits the exception message.
2. `php tests/test_sync.php 2>&1 | grep -c 'FAIL'` — output `0`, exit 1 (`grep` found no matches).
3. `bash bin/check.sh 2>&1 | tail -2` — exit 0:
   ```
   GATE: PASS
   ```
4. `grep -n "phone match with empty existing name" tests/test_sync.php | wc -l` — output `1` (expected 4).
5. `wc -l tests/*.php | tail -1` — output `  9000 total` (budget met).

Причина: тест `test_sync.php` завершается фатальной ошибкой при вызове `PDO->exec()`; также найдено 1 совпадение вместо ожидаемых 4. Файлы не менял. До запуска команд рабочее дерево уже содержало изменения в `src/SyncEngine.php`, `tests/test_sync.php` и неотслеживаемый `.agent-work/codex-role.lock`.

⚪ проверяет агент, потому что требуется терминал: проверка теста и гейта завершена.

Доказательство: команды 1–5 выше → приведённый дословно вывод.
