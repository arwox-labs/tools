KINT не затрагивал. Добавил обработку `crm.timeline.comment.list` и `crm.timeline.comment.add` в мок, а также 4 сценария, вызывающих настоящий `SyncEngine`.

3 платёжных сценария прошли: найденный дубль, восстановление из `pending` и отправка нового комментария. Сценарий счёта не прошёл: состояние осталось `pending`, ожидаемое `sent`. Поэтому вердикт — **«тесты выявили дефект»**; приёмка не завершена.

- `php tests/test_sync.php` → `416 passed, 1 failed`.
- `wc -l tests/*.php | tail -1` → `8621 total`.
- `bash bin/check.sh` → `GATE: FAILED (1 check group(s) red)`, группа `sync` из-за сценария счёта.
- Изменён только [tests/test_sync.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_sync.php); обнаружено также уже имевшееся изменение [src/SyncEngine.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php), его не менял.

✅ Проверки платежных комментариев добавлены — результат виден в выводе `php tests/test_sync.php`.  
⚪ Проверку счета нужно исправить и повторить агенту: текущий fixture оставляет состояние `pending`.

**Дальнейшие шаги**

- Исправить invoice-сценарий в `tests/test_sync.php` и повторить тесты и гейт.
- Выбор владельца не требуется.
