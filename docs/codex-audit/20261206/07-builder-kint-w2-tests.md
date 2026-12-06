**Вердикт: заблокировано.**

Изменены разрешённые тесты: в `test_smoke.php` assertion с прежней меткой проверяет не менее 2 чтений и не менее 2 различных периодов; в `test_sync.php` fixture возвращает сломанную заявку только для первого вызова `GetBookingList`.

Проверки:

- `php tests/test_smoke.php` → `36 passed, 0 failed`.
- `php tests/test_sync.php` → целевые проверки проходят, но итог `402 passed, 11 failed`.
- `bash bin/check.sh` → `GATE: FAILED`: sync, бюджет тестов (`9004` строки при лимите `9000`) и git hygiene (коммит напрямую в `main`).
- `git diff --stat` по разрешённым тестам → `tests/test_smoke.php`, `tests/test_sync.php`. В рабочем дереве также уже изменён `src/SyncEngine.php`; его не трогал.

Оставшиеся 11 падений и превышение бюджета препятствуют выполнению критериев атома. Коммит не выполнял.
