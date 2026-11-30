Изменён только [demo/index.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/demo/index.php). Резервный `GetBookingStatus` использует кэш на 60 секунд с ключом из отсортированных ref. Ответы с ошибкой и исключения не кэшируются.

Проверки:

- `php -l demo/index.php` → `No syntax errors detected in demo/index.php`
- `bash bin/check.sh 2>&1 | tail -3` → `GATE: PASS`
- Два запроса к списку: первый `first_http=200 first_time=3.840251`, второй `second_http=200 second_time=0.118026`
- JSON второго ответа: `total=4 statuses_nonempty=yes`
- Проверку `strace` на PHP-воркерах выполнить не удалось: в окружении не видны процессы PHP/nginx, а endpoint доступен только извне. Поэтому отсутствие connect на `:4436` не подтверждено.
- `git diff --check -- demo/index.php` вывода не дал.
