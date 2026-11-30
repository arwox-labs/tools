**Реализовано:** в `syncBookings()` после фильтра номера вызывается `observeRegistry()`. Метод записывает текущие заявки и отмечает их проверенными, затем проверяет до 50 остальных записей порциями по 5. Для терминального статуса запись помечается `cancelled` с сохранением номера и даты; при коде `1025` состояние не меняется.

Критерий реального тика и проверки SQLite **не подтверждён**: команда доступа к `/var/lib/kint-b24/sync.db` была отклонена средой с `approval required by policy` до запуска. Тик не выполнен.

Проверки и результаты:

```text
php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php

php tests/test_sync.php 2>&1 | tail -1
ALL GREEN

bash bin/check.sh 2>&1 | tail -2
GATE: PASS

git diff --check
(пустой вывод; exit_code=0)

git diff --stat
 src/SyncEngine.php | 86 ++++++++++++++++++++++++++++++++++++++++++++++++++++++
 1 file changed, 86 insertions(+)
```

✅ Реестр обновляется в каждом тике — ⚪ реальный тик и SQLite проверяет агент, потому что среда отклонила доступ к `/var/lib/kint-b24/sync.db`.  
Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`; SQLite-проверка не запущена.
