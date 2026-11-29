Атом A2c выполнен: проверка теперь принимает `demoListRow(` и требует `demoCachedRowMeta($id)`. Изменял только `tests/test_demo.php`.

Проверки:

```text
php -l tests/test_demo.php
No syntax errors detected in tests/test_demo.php

php tests/test_demo.php 2>&1 | tail -2
  - rowmeta payment equals demoPaymentStatus(billed, paid)
ALL GREEN

wc -l tests/*.php | tail -1
  9000 total

bash bin/check.sh 2>&1 | tail -1
GATE: PASS
```

В файле уже было постороннее изменение проверки TTL с 60 на 300 секунд; сохранил его без изменений. Первый запуск общего гейта завершился с `GATE: FAILED`; повторный полный прогон вывел `GATE: PASS`.
