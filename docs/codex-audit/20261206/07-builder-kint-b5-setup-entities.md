КИНТ не затронут. Изменены только `bin/setup-b24.php` и `tests/test_setup.php`.

Setup берёт схему из каталога и обрабатывает 51 пару «сущность + код». Поля с `fill=never` входят в схему, а общие коды сделки и компании обрабатываются отдельно. Для подписей `ru` и `en` используется название из каталога.

**Атом b5 не прошёл приёмку.** Офлайн-прогон `bash bin/check.sh` вернул `GATE: FAILED (2 check group(s) red)`. Для `PASS` нужны правки ещё в двух файлах:

- В [docs/b24-methods.txt](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/b24-methods.txt) зарегистрировать четыре метода чтения и создания полей компании для REST 3.0 и legacy. `php bin/registry-check.php` → `registry drift: 4`.
- В [tests/test_sync.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_sync.php:1245) перевести проверки кодов и типов со старой таблицы в исходнике setup на каталог. Гейт вывел `=== Results: 408 passed, 3 failed ===`.

⚪ Проверяет агент, потому что проверки выполняются локально на заглушке. Доказательство: `php -l bin/setup-b24.php` → `No syntax errors detected in bin/setup-b24.php`, `php tests/test_setup.php` → `All setup tests passed.`, `wc -l tests/*.php | tail -1` → `8945 total`. В офлайн-плане найдено одно совпадение: `[PLAN] UF_CRM_KINT_INN via crm.company.field.custom.add`.
