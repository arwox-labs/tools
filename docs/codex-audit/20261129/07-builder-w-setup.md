**Готово.** В `bin/setup-b24.php` REST 3.0 payload сделки теперь использует документированные `name`, `userTypeId`, `editFormLabel` и остальные camelCase поля; `entityId` удалён. В `tests/test_setup.php` обновлена проверка payload. Проверка также подтверждает, что на основном пути не вызывается `crm.deal.userfield.add`. Legacy-путь для `enumeration` и `file` сохранён.

Официальная документация Bitrix24 указывает: “The method does not create fields of the ‘List’ `enumeration` and ‘File’ `file` types” и требует `name` и `userTypeId` в `fields` ([документация REST 3.0](https://apidocs.bitrix24.com/api-reference/crm/rest-v3/fields/crm-entity-field-custom-add-rest-v3.html)).

Проверки:

- `bash bin/check.sh` → `GATE: PASS`; gate сообщает размер тестов `8997 lines (budget 9000)`.
- `wc -l tests/*.php | tail -1` → `8997 total`
- `php -l bin/setup-b24.php` → `No syntax errors detected in bin/setup-b24.php`

Реальных вызовов B24 не запускал. Изменены только указанные файлы.
