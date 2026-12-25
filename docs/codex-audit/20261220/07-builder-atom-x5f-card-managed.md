**x5f.card-managed — реализовано.** КИНТ не затронут.

В [bin/setup-b24.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:746) функция требует `UF_CRM_KINT_*` поля сделки из каталога с `fill !== 'never'`. При отсутствии полей исключение перечисляет их коды в алфавитном порядке. Сторонние поля исключены из проверки, подсчёта и списка добавляемых полей. Уже размещённые на карточке сторонние поля сохраняются.

- `php -l bin/setup-b24.php` → `No syntax errors detected in bin/setup-b24.php`
- `grep -n 'Missing managed UF_CRM_KINT_' bin/setup-b24.php` → 1 совпадение внутри функции, строка 757.
- `git diff --check` → код выхода 0, вывод пуст.

Diff ограничен функцией и её PHPDoc. Логика записи карточки и проверки после записи сохранена.

PASS
