Правка в `tests/test_demo.php` применена: проверка ищет `МСК` в `$lastSyncMember`, а `Europe/Moscow` — в `$indexSource`.

Все четыре проверки прошли:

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

В diff по разрешённому файлу видны также два соседних изменения, которые уже присутствовали в рабочем дереве; я их не менял. Git-операции не выполнял.
