Вердикт: **заблокировано** — изменение внесено, но критерии приёмки не выполнены.

Изменены только [SyncEngine.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php) и [test_sync.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_sync.php). `fetchBookings()` теперь объединяет результаты месячных запросов; пустое окно и проброс ошибок сохранены.

Проверки:

- `php tests/test_sync.php` → `400 passed, 13 failed`; среди падений остаётся проверка месячных окон.
- `bash bin/check.sh` → `GATE: FAILED (3 check group(s) red)`; строки тестов — `9000`, бюджет соблюдён. Гейт отмечает `sync`, `smoke` и запуск непосредственно на `main`.
- `grep -c widePeriodChunks src/SyncEngine.php` → `3`.

Живые вызовы КИНТ и B24 не выполнялись; коммит не создавался.
