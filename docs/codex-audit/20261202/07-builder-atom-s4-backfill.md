Изменил только `src/SyncEngine.php`: добавил вызов `backfillEmptyStatusEnums()` после сверки отмен и метод, который находит сделки KINT с пустыми статусами, получает статус брони и обновляет только распознанные enum поля. `STAGE_ID` в обновление не включается. Также добавил проверку несоответствия портала, чтобы сохранить запрет B24 запросов в этом случае. `bin/sync.php` не запускал.

Проверки:

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php

$ grep -n 'backfillEmptyStatusEnums' src/SyncEngine.php
201:        $this->backfillEmptyStatusEnums();
365:    private function backfillEmptyStatusEnums(): void

$ bash bin/check.sh 2>&1 | tail -2
GATE: PASS
```

✅ Дозаполнение пустых enum статусов добавлено — владельцу проверить без терминала нельзя.  
⚪ Проверяет агент: выполнение изменяющего метода требует рабочего подключения к KINT и Bitrix24.  
Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`
