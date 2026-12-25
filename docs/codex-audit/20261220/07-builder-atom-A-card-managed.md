Атом `x5f.card-managed-main` реализован в [bin/setup-b24.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:684). Карточка требует все управляемые каталогом поля `UF_CRM_KINT_*`. Лишние поля портала исключены из подсчёта и списка добавляемых полей. При отсутствии обязательных полей исключение перечисляет их коды.

- `php -l bin/setup-b24.php` — `No syntax errors detected in bin/setup-b24.php`.
- `grep` нашёл 1 строку с новым исключением, на строке 699.
- `git diff --check` завершился без вывода. Diff ограничен PHPDoc и начальным блоком `kintSetupDealCardConfig`. Остальная логика карточки сохранена.

PASS
