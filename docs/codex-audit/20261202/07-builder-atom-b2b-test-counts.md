Обновил ожидания для расширенного каталога в двух разрешённых файлах. Добавил `UF_CRM_KINT_BALANCE` типа `double` и включил поле в ожидаемый набор setup-теста. Изменены только `tests/test_sync.php` и `tests/test_setup.php`.

Проверки:

```text
$ php -l tests/test_sync.php tests/test_setup.php
No syntax errors detected in tests/test_sync.php
No syntax errors detected in tests/test_setup.php

$ php tests/test_sync.php 2>&1 | tail -2
=== Results: 372 passed, 0 failed ===
ALL GREEN

$ php tests/test_setup.php 2>&1 | tail -2

All setup tests passed.

$ cat tests/*.php | wc -l
9000

$ bash bin/check.sh 2>&1 | tail -2

GATE: PASS
```

✅ Счётчики и фикстуры обновлены — владельцу можно проверить запуском команд выше.  
Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`
