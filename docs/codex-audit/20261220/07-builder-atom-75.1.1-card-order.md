Атом 75.1.1 реализован. В [bin/setup-b24.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:702) управляемые поля отбираются в порядке ответа портала. При равных `SORT` сортировка сохраняет этот порядок. Изменён только указанный блок.

- `php -l bin/setup-b24.php` — `No syntax errors detected in bin/setup-b24.php`
- `grep -n 'managedSet' bin/setup-b24.php` — 2 совпадения, на строках 702 и 705.
- `git diff --check` — код 0, вывод пуст.

PASS
