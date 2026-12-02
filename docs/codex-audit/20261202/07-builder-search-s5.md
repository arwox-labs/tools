Изменил только `demo/lib.php`: `demoSearchRefs` больше не принимает KINT-клиент и не вызывает КИНТ. Поиск заявок идёт по локальному реестру и сделкам из B24; запросы к контактам разделены по форме запроса, контактов обрабатывается не более пяти. Добавлены кэш на 300 секунд и проверка бюджета 2,5 секунды между шагами.

Проверки:

```text
$ php -l demo/lib.php
No syntax errors detected in demo/lib.php

$ grep -n "microtime\|search:refs\|%PHONE\|%LAST_NAME" demo/lib.php | head -6
276:    $startedAt = microtime(true);
277:    $cacheKey = 'search:refs:' . md5($query);
288:    $expired = static fn(): bool => microtime(true) - $startedAt > 2.5;
338:        'filter' => [$isNumericQuery ? '%PHONE' : '%LAST_NAME' => $query],

$ bash bin/check.sh 2>&1 | tail -2
GATE: PASS
```

✅ Поиск ограничен по времени и работает без вызовов КИНТ — можно проверить поиском в демо.  
Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`

⚪ Проверяет агент: `demo/lib.php` — по результату `php -l` и `bin/check.sh`.
