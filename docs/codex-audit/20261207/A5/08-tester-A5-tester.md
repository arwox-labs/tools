**Что сделано**

В `tests/test_sync.php` ожидание обновлено: контакт создаётся, `PHONE` отсутствует, сделка создаётся, маркер `deal_skipped_no_contact` отсутствует.

**Что это значит**

`test_sync.php` прошёл. Smoke-suite и общий гейт не прошли. В `bin/smoke-b24.php` у гостя уже указан телефон `+79000000000`, но `kint_smoke_run` создаёт 0 сделок. Изменить источник фикстуры нельзя в заданных границах: разрешены только 2 тестовых файла, а `tests/test_smoke.php` вызывает фикстуру из `bin/`. Поэтому smoke-патч не внесён.

**Итог: тесты выявили дефект**

- ✅ Проверка отсутствия телефона контрагента сохранена — `[tests/test_sync.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_sync.php)`.
- ✅ `php tests/test_sync.php` → `413 passed, 0 failed`, `ALL GREEN`.
- ✅ `wc -l tests/*.php` → `9000 total`.
- ❌ `php tests/test_smoke.php` → `29 passed, 7 failed`.
- ❌ `bash bin/check.sh` → `GATE: FAILED (1 check group(s) red)`, группа `smoke`.

Доказательство: `bash bin/check.sh` → `GATE: FAILED (1 check group(s) red)`.

**Дальнейшие шаги**

- Для исправления smoke нужно разрешить правку фикстуры в `bin/smoke-b24.php` либо предоставить тестовую точку настройки фикстуры внутри разрешённых файлов.
- После этого повторить `php tests/test_smoke.php` и `bash bin/check.sh`; выбор требуется от владельца, поскольку текущие файловые границы не позволяют исправить обнаруженное поведение.
