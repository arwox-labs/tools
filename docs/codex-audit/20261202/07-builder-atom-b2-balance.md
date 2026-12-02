Добавлено поле `UF_CRM_KINT_BALANCE` типа `double` в каталоге и настройке B24. В `SyncEngine` остаток вычисляется через `balanceValue()` для сводки счетов и для `paymentFields`, когда доступны оба итога. При неизвестной сумме оплаты сохраняется прежнее поведение стадии сделки. Тексты событий не редактировал; `bin/setup-b24.php` не запускал.

Изменены только три файла из задания; уже существующие правки в рабочем дереве сохранены.

✅ Поле добавлено в код — владелец может проверить командой `grep -n 'UF_CRM_KINT_BALANCE' src/FieldCatalog.php src/SyncEngine.php bin/setup-b24.php | head` → вывод содержит определение поля в каталоге и setup, а также места его выбора и вычисления в `SyncEngine`.

Доказательство: `php -l src/FieldCatalog.php src/SyncEngine.php bin/setup-b24.php` → три строки `No syntax errors detected`.

⚪ Результат гейта проверяет агент, потому что требуется запуск `bash bin/check.sh`: команда завершилась `GATE: FAILED (2 check group(s) red)`, а не `GATE: PASS`. Подробный вывод указывал на ожидания тестов по прежнему числу полей и setup-мок без `UF_CRM_KINT_BALANCE`; тесты менять запрещено.
