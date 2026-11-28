Изменил только `demo/index.php`: после итогов карточки добавляется секция «Поля B24», если `data.b24_fields` — непустой массив. Значения выводятся через `defRow` и `textContent`; пустые строки показываются как «—».

Проверки:

- `php -l demo/index.php` → `No syntax errors detected in demo/index.php` (rc=0)
- `grep -c "b24_fields" demo/index.php` → `2` (rc=0)
- `bash bin/check.sh` → `GATE: PASS` (rc=0)
