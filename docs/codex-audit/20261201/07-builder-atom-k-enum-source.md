Изменил только [src/SyncEngine.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php): enum статуса заявки теперь берётся из исходных данных; вычисления платёжного enum перенесены в обработку счетов, а оплата для расчёта стадии переиспользуется. Удалил запись в строковое поле `UF_CRM_KINT_KINT_STATUS`.

Проверки:

```text
php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php

grep -n "UF_CRM_KINT_PAYMENT_STATUS'\|UF_CRM_KINT_KINT_STATUS'" src/SyncEngine.php
(пустой вывод)
```

`php tests/test_sync.php | tail -3` завершился с ошибкой: `FieldMapper::paymentStatus()` объявлен `private`, поэтому вызов из `SyncEngine` вызывает fatal error. Два последних теста получили `[FAIL]`. `bash bin/check.sh | tail -4` завершился с `GATE: FAILED (1 check group(s) red)`.

Чтобы исправить блокер, нужно сделать `FieldMapper::paymentStatus()` доступным из `SyncEngine`; это затронет второй файл, запрещённый условиями задания.

⚪ проверяет агент, потому что требуется запуск командой.

Доказательство: `bash bin/check.sh | tail -4` → `GATE: FAILED (1 check group(s) red)`
