Изменил только участок `processInvoicesForBooking` в `src/SyncEngine.php`: при ошибке статуса пишется заданное предупреждение, но стадия и платёжный enum продолжают рассчитываться. `reconcileCancelledBookings` не менял. В файле были и другие изменения до этой правки; они сохранены.

Проверки:

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php

$ php tests/test_sync.php 2>&1 | tail -2
=== Results: 372 passed, 0 failed ===

$ bash bin/check.sh 2>&1 | tail -2
ALL GREEN
GATE: PASS
```

✅ Стадия выставляется и при недоступном статусе — проверить командами выше.  
Доказательство: `php -l src/SyncEngine.php` → `No syntax errors detected in src/SyncEngine.php`; `php tests/test_sync.php 2>&1 | tail -2` → `=== Results: 372 passed, 0 failed ===`; `bash bin/check.sh 2>&1 | tail -2` → `ALL GREEN` / `GATE: PASS`.
