Атом выполнен. Изменён только [demo/lib.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/demo/lib.php): добавлена `demoRequisiteLine()` и поле `requisites` в данных карточки.

Дословный вывод проверок:

1. `php -l demo/lib.php` → `No syntax errors detected in demo/lib.php`
2. Вызов с заполненными ИНН, КПП и наименованием → `[{"label":"Полное наименование","value":"МАОУ ДО СШОР №4"},{"label":"ИНН","value":"5259028919"},{"label":"КПП","value":"525901001"}]`
3. Вызов с `null` → `[]`
4. `grep -c "demoRequisiteLine" demo/lib.php` → `2`
