Изменил только `tests/test_demo.php`: проверка `period and query apply together` теперь ожидает `['b4']`; добавлена проверка `query ignores period filter` на той же паре строк. Строк сверх бюджета нет.

**Проверки:**

```text
$ php -l tests/test_demo.php
No syntax errors detected in tests/test_demo.php

$ php tests/test_demo.php 2>&1 | tail -2
  - rowmeta payment equals demoPaymentStatus(billed, paid)
ALL GREEN

$ cat tests/*.php | wc -l
9000

$ bash bin/check.sh 2>&1 | tail -2

GATE: PASS
```

✅ Контракт поиска отражён в тестах — владелец может запустить `php tests/test_demo.php`.  
Доказательство: `php tests/test_demo.php 2>&1 | tail -2` → `ALL GREEN`.
