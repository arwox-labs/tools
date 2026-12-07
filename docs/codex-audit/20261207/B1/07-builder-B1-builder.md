Не касается KINT. **Реализовано** в единственном файле — [src/SyncEngine.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php).

Перед каждым из 4 вызовов `add` теперь проверяется ключ намерения. Если значение `pending`, создание блокируется и пишется `create-guard`; перед вызовом сохраняется `pending`, после успешного ответа и существующего `saveMapping` для сделки и контакта — `done`. Поиск компании, реквизита и контакта сохранён.

Проверки:

- `php -l src/SyncEngine.php` → `No syntax errors detected in src/SyncEngine.php`
- `grep -c 'create-intent:' src/SyncEngine.php` → `12`
- `grep -c 'create-guard' src/SyncEngine.php` → `4`
- `php tests/test_sync.php` → `=== Results: 417 passed, 0 failed ===` / `ALL GREEN`
- `bash bin/check.sh` → `GATE: PASS`
- `git diff --stat -- src/SyncEngine.php` → `1 file changed, 24 insertions(+)`

Дальнейшие шаги:

- Патч готов к приёмке лидом; коммит не выполнял.
- Выбор владельца не требуется.
