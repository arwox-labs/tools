PASS

Атом 75.11, PR #596. Замечаний по указанному SHA нет.

- При равном `SORT` порядок полей совпадает с базой `a1e493b`. Код перебирает строки в порядке ответа портала, фильтрует их по набору управляемых полей и применяет прежний стабильный `usort`. [bin/setup-b24.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:702)
- Управляемый набор включает поля сделок из `FieldCatalog` с префиксом `UF_CRM_KINT_` и `fill !== 'never'`. При отсутствии поля `RuntimeException` перечисляет недостающие коды в лексикографическом порядке. Сторонние поля с этим префиксом исключены из `$kintNames`, `$requiredNames`, итогового счётчика и добавляемых элементов карточки. Уже настроенные элементы сохраняются. [bin/setup-b24.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:690)
- Остальной код совпадает с базой, включая обработку полей без префикса КИНТ, добавление элементов, запись, чтение после записи и возврат счётчика. `git diff --numstat` показал `17` добавленных и `10` удалённых строк в `1` файле. Изменены `1` функция и её английский PHPDoc. Тестовые файлы в diff отсутствуют. [bin/setup-b24.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php:712)
- `git diff --check` завершился с кодом `0`. `php -l` на содержимом файла из указанного SHA вернул `No syntax errors detected in Standard input code`. Gitleaks проверил `2` коммита и вернул `no leaks found`.

CI `test` для этого SHA прошёл по данным лида, запуск `50659134751`. GitHub и PHPStan оставались за пределами локальной проверки по условиям атома.

REVIEW_PASS sha=41e001361c3ae1bb879d900c70073789a251b484
