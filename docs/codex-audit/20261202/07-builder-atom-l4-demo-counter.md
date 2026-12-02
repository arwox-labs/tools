Изменил только `src/SyncEngine.php` и `demo/index.php`. Счётчик пропускает заявки с совпавшим `booking-cheap`, а bulk-обновления считает по результатам B24. Демо показывает «обновлено N из M», если статистика тика сохранена. `bin/sync.php` не запускал.

Проверки:

```text
$ php -l src/SyncEngine.php demo/index.php
No syntax errors detected in src/SyncEngine.php
No syntax errors detected in demo/index.php

$ grep -n 'sync:last_tick_stats' src/SyncEngine.php demo/index.php
src/SyncEngine.php:191:        $this->store->saveState('sync:last_tick_stats', json_encode(
demo/index.php:695:        $statsJson = $store->getState('sync:last_tick_stats');

$ bash bin/check.sh 2>&1 | tail -2
GATE: PASS
```

✅ Демо показывает число обновлённых заявок — владелец может увидеть его в строке состояния.  
Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`  
⚪ Проверку фактического счётчика на живом тике выполняет лид; запуск `bin/sync.php` был запрещён.
