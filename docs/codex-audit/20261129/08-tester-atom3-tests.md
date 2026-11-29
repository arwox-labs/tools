Изменил только `tests/test_sync.php` и `tests/test_b24.php` (второй файл не потребовал правок). Добавил тесты маппинга реквизитов, обработку трёх requisite-методов в моке и проверку, что повторный тик не создаёт реквизит повторно. Исправил проверку нового префикса `стрРеквизиты`. Для соблюдения лимита сократил 22 пустые строки в `tests/test_sync.php`.

Проверки:

```text
php tests/test_sync.php
=== Results: 349 passed, 0 failed ===
ALL GREEN
test_sync_rc=0
```

```text
php tests/test_b24.php
All B24 transport tests passed.
test_b24_rc=0
```

```text
wc -l tests/*.php | tail -1
  8999 total
```

```text
grep -c "crm.requisite.add" tests/test_sync.php
3
```
