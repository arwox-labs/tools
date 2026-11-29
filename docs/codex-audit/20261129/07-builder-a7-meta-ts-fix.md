KINT не затрагивал. Атом A7 выполнен: `demoCachedRowMeta()` теперь добавляет время записи кэша в `ts`; TTL списка снижен до 240 секунд, автообновление установлено на 60 секунд. Изменены только `demo/lib.php` и `demo/index.php`.

Проверки:

```text
php -l demo/lib.php && php -l demo/index.php
No syntax errors detected in demo/lib.php
No syntax errors detected in demo/index.php

grep -n "\$meta\['ts'\] = cacheStamp" demo/lib.php
405:    $meta['ts'] = cacheStamp($key) ?? 0;

grep -n "AUTO_REFRESH_MS = 60000\|cacheGet(\$cacheKey, 240)" demo/index.php
715:            $part     = cacheGet($cacheKey, 240);
1623:  var AUTO_REFRESH_MS = 60000;

php tests/test_demo.php 2>&1 | tail -2
  - rowmeta payment equals demoPaymentStatus(billed, paid)
ALL GREEN

bash bin/check.sh 2>&1 | tail -1
GATE: PASS
```

Итоговый diff затрагивает два разрешённых файла. Посторонний `.agent-work/codex-role.lock` оставлен без изменений. Навыки и плагины не подключал.
