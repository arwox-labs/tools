КИНТ не затронут. На demo-портале Bitrix24 создано поле сделки `UF_CRM_KINT_GUEST_DOB` типа `date`. В [bin/setup-b24.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:70) добавлена ровно одна строка.

- `php bin/setup-b24.php --verify` → `[OK]      UF_CRM_KINT_GUEST_DOB type=date`
- `php bin/setup-b24.php --dry-run` → `[SKIP] UF_CRM_KINT_GUEST_DOB already exists`
- `grep -n "UF_CRM_KINT_GUEST_DOB" bin/setup-b24.php src/FieldMapper.php` вернул одну строку из setup. Код поля совпадает с [SyncEngine.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php:1910), где формируется значение для сделки. `FieldMapper` использует `BIRTHDATE` для контакта.
- `bash bin/check.sh` → `GATE: FAILED (2 check group(s) red)`. Проверки `sync` и `setup` ожидают прежний состав полей. Правки в `src/` и `tests/` в рамках атома не вносились.

✅ Поле зарегистрировано на demo-портале. В настройках пользовательских полей сделок найдите «КИНТ: Дата рождения гостя» и проверьте тип «Дата». Критерии приёмки атома выполнены частично.
