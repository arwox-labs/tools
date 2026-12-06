**KINT не затрагивал. Вердикт: заблокировано.** Патч внесён в три разрешённых файла, `php tests/test_setup.php` проходит, но общий критерий приёмки не выполнен: `bash bin/check.sh` завершился с `GATE: FAILED`.

Изменения в [FieldCatalog.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldCatalog.php): статусы каталога переведены на `sync`, `conditional`, `never`; для `never` указаны причины, `GC_ROOM` отмечено как `sync`.

В [setup-b24.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php) поля `never` пропускаются, существующие удаляются, а `--verify` сообщает о лишних KINT-полях. REST 3.0 удаляет поле по коду, legacy API — по числовому ID из списка, согласно [документации REST 3.0](https://apidocs.bitrix24.com/api-reference/crm/rest-v3/fields/crm-entity-field-custom-delete-rest-v3.html) и [legacy API](https://apidocs.bitrix24.com/api-reference/crm/deals/user-defined-fields/crm-deal-userfield-delete.html).

**Доказательства проверок:**

- Каталог без `reason` у `never`: команда из задания вывела пустой результат.
- `php tests/test_setup.php` → `All setup tests passed.`
- `grep -c "unexpected field" bin/setup-b24.php` → `2`.
- `wc -l tests/*.php` → `9000 total`.
- `git diff --check` → без вывода.
- `bash bin/check.sh` → `FAIL sync`; провалились три старых ожидания в `tests/test_sync.php`: число включённых полей, статус `always` для двух налоговых полей и старый счётчик каталога. Этот файл вне разрешённого списка, поэтому исправить несовместимые ожидания в рамках атома нельзя.

✅ Изменены только [FieldCatalog.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldCatalog.php), [setup-b24.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php) и [test_setup.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_setup.php).  
⚪ Общий гейт проверяет агент, потому что исправление его оставшихся ожиданий потребовало бы менять запрещённый файл `tests/test_sync.php`.  
**Доказательство:** `bash bin/check.sh` → `GATE: FAILED (1 check group(s) red)`.
