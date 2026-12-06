КИНТ не затронут. Атом **b1** выполнен. Изменены только [FieldCatalog.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldCatalog.php:14) и [test_sync.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_sync.php:1225).

В каталоге 44 записи для сделок, 3 для контактов и 4 для компаний. `COMPANY_PHONE` и `COMPANY_EMAIL` есть у сделок и компаний. `INN` и `KPP` добавлены только для компаний с `type=string`, `fill=always` и `enabled=true`. `byEntity()` возвращает пустой массив для неизвестной сущности. Инварианты каталога и тесты setup прошли.

✅ Матрицу можно проверить в блоке тестов каталога.  
Доказательство: проверка `FieldCatalog::all()` → `[deal] => 44`, `[contact] => 3`, `[company] => 4`.

⚪ Синтаксис и гейт проверил агент в изолированной копии с тестовой конфигурацией. Гейт использовал режим CI, проверки стендов пропущены.  
Доказательство: `php -l src/FieldCatalog.php` → `No syntax errors detected in src/FieldCatalog.php`; `bash bin/check.sh` → `GATE: PASS`; `wc -l tests/*.php | tail -1` → `9000 total`.
