Изменения внесены в каталог полей, маппер и демо. Удалил строковые статусы, переименовал заголовки enum-полей и обновил метки демо. В `test_sync.php` и `test_demo.php` обновил ожидания. Коды списков и их значения не менял.

Проверки:

```text
$ php -l src/FieldCatalog.php src/FieldMapper.php demo/lib.php
No syntax errors detected in src/FieldCatalog.php
No syntax errors detected in src/FieldMapper.php
No syntax errors detected in demo/lib.php
```

```text
$ grep -rn "UF_CRM_KINT_PAYMENT_STATUS'" src/ demo/ | head -3
src/SyncEngine.php:467:            FieldMapper::scalar($fields['UF_CRM_KINT_PAYMENT_STATUS'] ?? '')
src/SyncEngine.php:1010:            FieldMapper::scalar($fields['UF_CRM_KINT_PAYMENT_STATUS'] ?? '')
```

Ожидаемая пустая выдача не получена: `SyncEngine.php` всё ещё читает удалённый ключ. Кроме того, `bin/setup-b24.php` сохраняет старые строковые поля. Эти файлы не входят в разрешённую область изменений.

```text
$ grep -n "Статус оплаты\|Статус заявки" src/FieldCatalog.php demo/lib.php | head -6
src/FieldCatalog.php:52:... 'title' => 'Статус оплаты' ...
src/FieldCatalog.php:53:... 'title' => 'Статус заявки' ...
demo/lib.php:563:        'UF_CRM_KINT_PAYMENT_STATUS_ENUM' => 'КИНТ: Статус оплаты',
demo/lib.php:564:        'UF_CRM_KINT_KINT_STATUS_ENUM' => 'КИНТ: Статус заявки',
```

`test_demo.php`: `ALL GREEN`. `test_sync.php`: `365 passed, 1 failed` — проверка ожидает, что setup не содержит коды двух удалённых полей. Итоговый gate:

```text
$ bash bin/check.sh | tail -5
  OK   no duplicated assertion labels
  OK   test suite size 8996 lines (budget 9000)
  OK   on branch codex/2026-12-01-enum-only (not main/master)
  OK   no .env in the index
GATE: FAILED (2 check group(s) red)
```

⚪ Остаточные обращения к старым кодам и красный gate проверяются агентом: исправить их означало бы выйти за пределы разрешённых файлов.

✅ Названия и метки двух списковых полей обновлены — владелец может проверить их в карточке демо.  
Доказательство: `grep -n "Статус оплаты\|Статус заявки" src/FieldCatalog.php demo/lib.php | head -6` → вывод выше.
