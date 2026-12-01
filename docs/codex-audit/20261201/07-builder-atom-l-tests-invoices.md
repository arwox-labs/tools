Изменил только тестовый двойник в [tests/test_sync.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_sync.php): вызов `PaymentStatusByDocument` с `Детализация=true` теперь формирует строки из фикстур счетов, а вызов без детализации передаётся родительскому двойнику.

Проверки не достигли приёмки:

- `php tests/test_sync.php | tail -3` → завершается фатальной ошибкой: `Call to private method KintB24\FieldMapper::paymentStatus()`. Также падают проверки пакетного обновления счетов; это требует изменения продуктового кода, запрещённого в этом атоме.
- `bash bin/check.sh | tail -4` → `GATE: FAILED (2 check group(s) red)`.
- `wc -l tests/*.php | tail -1` → `9014 total` (бюджет превышен).

В рабочем дереве уже есть изменение `src/SyncEngine.php`; я его не менял. Доказательство: команды проверок выше → приведённый вывод. ⚪ Приёмка не пройдена: устранение фатальной ошибки потребует выхода за разрешённый файл.
