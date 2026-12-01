Изменил только [bin/setup-b24.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/setup-b24.php) и [tests/test_setup.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_setup.php). Строковые статусы убраны, статус заявки планируется через `_ENUM`. Ожидания тестов обновлены по фактическому выводу: 52 плана, 36 полей сделки, 39 полей в verify. Существующие варианты `_ENUM` сохранены.

Запрошенные проверки:

```text
$ php -l bin/setup-b24.php
No syntax errors detected in bin/setup-b24.php

$ grep -c "UF_CRM_KINT_PAYMENT_STATUS'" bin/setup-b24.php
0
$ grep -c "UF_CRM_KINT_KINT_STATUS'" bin/setup-b24.php
0

$ php tests/test_setup.php | tail -3
[PASS] legacy verify detects type drift

All setup tests passed.

$ bash bin/check.sh | tail -4
  OK   on branch codex/2026-12-01-enum-only (not main/master)
  OK   no .env in the index

GATE: FAILED (1 check group(s) red)

$ wc -l tests/*.php | tail -1
  8993 total
```

Общий gate не прошёл: `tests/test_sync.php` всё ещё ожидает 47 кодов setup и таблицу типов для 43 кодов. Исправление этого файла запрещено заданной областью, поэтому критерий `GATE: PASS` остался невыполненным.

✅ Удалены строковые декларации, а тест setup проходит — проверить можно просмотром изменений двух указанных файлов.  
⚪ Общий gate проверен агентом: он падает на устаревших ожиданиях в `tests/test_sync.php`, который не входит в разрешённый список файлов. Доказательство: `bash bin/check.sh` → `FAILED: setup declares 47 UF_CRM codes; setup type table parsed for all 43 remaining codes`.
