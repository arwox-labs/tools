Добавлены оба списочных поля в каталог и настройку B24. В `processBooking()` и bulk-ветке значения enum записываются через общий `statusEnumId()`; строковые поля сохранены. Старые поля не удалялись и не отключались, вызовов методов КИНТ не было.

Проверки:

```text
$ php -l src/FieldCatalog.php src/SyncEngine.php bin/setup-b24.php
No syntax errors detected in src/FieldCatalog.php
No syntax errors detected in src/SyncEngine.php
No syntax errors detected in bin/setup-b24.php

$ php bin/setup-b24.php --dry-run | grep -E 'PAYMENT_STATUS_ENUM|KINT_STATUS_ENUM'
  [PLAN] UF_CRM_KINT_PAYMENT_STATUS_ENUM via crm.deal.userfield.add
  [PLAN] UF_CRM_KINT_KINT_STATUS_ENUM via crm.deal.userfield.add

$ grep -c 'statusEnumId' src/SyncEngine.php
5
```

Gate не прошёл:

```text
$ bash bin/check.sh | tail -4
  OK   on branch codex/2026-12-01-status-enum (not main/master)
  OK   no .env in the index

GATE: FAILED (2 check group(s) red)
```

Полный вывод показывает, что существующие проверки ожидают прежние точные количества полей и не учитывают два новых enum-поля; также verify-тестовые данные считают их отсутствующими. Исправление этих ожиданий потребовало бы менять файлы вне разрешённого списка.

✅ Добавлены списочные статусы — владелец может проверить их в настройке B24: `php bin/setup-b24.php --dry-run`.  
⚪ Gate проверяет агент, потому что его тестовые ожидания требуют изменений вне разрешённых трёх файлов.  
Доказательство: `bash bin/check.sh` → `GATE: FAILED (2 check group(s) red)`.
