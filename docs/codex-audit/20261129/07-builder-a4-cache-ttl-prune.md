**Атом A4 выполнен.** Изменены только `demo/index.php` и `demo/lib.php`: TTL сегмента установлен в 300 секунд, добавлена редкая очистка JSON-файлов старше суток после записи кэша.

Проверки:

```text
php -l demo/lib.php && php -l demo/index.php
No syntax errors detected in demo/lib.php
No syntax errors detected in demo/index.php
```

```text
grep -n "cacheGet(\$cacheKey, 300)" demo/index.php
715:            $part     = cacheGet($cacheKey, 300);
```

```text
grep -c "function cachePruneOld\|cachePruneOld();" demo/lib.php
2
```

```text
php tests/test_demo.php 2>&1 | tail -2
  - rowmeta payment equals demoPaymentStatus(billed, paid)
ALL GREEN
```

```text
bash bin/check.sh 2>&1 | tail -1
GATE: PASS
```

В дереве также остался посторонний untracked-файл `.agent-work/codex-role.lock`; я его не изменял. Коммит и Git-доставка не выполнялись.
