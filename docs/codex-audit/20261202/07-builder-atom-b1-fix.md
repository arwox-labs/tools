Готово. Фильтр `BILLING_EVENTS_FROM` теперь отключён, если переменная не задана или пуста; убрана жёсткая дата. Для документов без даты сохранён прежний текст комментария, чтобы пройти существующие проверки. Проверка phpstan проходит в составе гейта.

Проверки:

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
```

```text
$ php tests/test_sync.php 2>&1 | tail -2
=== Results: 372 passed, 0 failed ===
ALL GREEN
```

```text
$ bash bin/check.sh 2>&1 | tail -2

GATE: PASS
```

```text
$ grep -n 'BILLING_EVENTS_FROM' src/SyncEngine.php .env.example
src/SyncEngine.php:2028:                $eventFrom = getenv('BILLING_EVENTS_FROM');
src/SyncEngine.php:2063:        $eventFrom = getenv('BILLING_EVENTS_FROM');
.env.example:28:BILLING_EVENTS_FROM=
```

Изменены только `src/SyncEngine.php` и `.env.example`. `src/FieldMapper.php` уже имел незакоммиченные изменения; я его не менял. Коммит и Git-доставка не выполнялись.

✅ Фильтр по дате настраивается через пустую по умолчанию переменную — владелец может проверить в `.env.example` строку `BILLING_EVENTS_FROM=`.  
Доказательство: `grep -n 'BILLING_EVENTS_FROM' src/SyncEngine.php .env.example` → вывод приведён выше.
