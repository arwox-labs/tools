Реализовано в `src/SyncEngine.php` и `tests/test_sync.php`: при пустом телефоне номер берётся через `GetGuestData`, нормализуется и попадает в контакт. Результат кэшируется по ID гостя на время работы `SyncEngine`; ошибка запроса вызывает `WARN` и оставляет причину пропуска `no_phone`.

Проверки:

- `bash bin/check.sh` → `GATE: PASS`
- `php tests/test_sync.php` → `335 passed, 0 failed`
- `wc -l tests/*.php | tail -1` → `9000 total`
