Реализовано в `src/SyncEngine.php` и `src/Store.php`. При ошибке `Contact is not found` синк удаляет устаревшую привязку контакта, пишет `WARN` с booking ID и contact ID и повторяет batch-обновление без `CONTACT_ID`. Прочие ошибки идут по прежнему пути. В `tests/test_sync.php` добавлен кейс с форматом ошибки из исключения B24.

Проверки:

```text
php tests/test_sync.php
=== Results: 340 passed, 0 failed ===
ALL GREEN
```

```text
bash bin/check.sh
GATE: PASS
```

```text
wc -l tests/*.php | tail -1
  8993 total
```

Git-команды не запускал, как указано в задании.
