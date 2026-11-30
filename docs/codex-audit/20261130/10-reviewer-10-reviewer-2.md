**FAIL.** Пункты 2 и 4 не прошли из-за ограничений записи в каталоге проекта. Демо-тест прошёл, запрос к БД вернул `2026-11-28`.

Рабочий каталог `/root/workspaces/projects/clients/sanatory-avto/kint-b24`, `TMPDIR=/tmp/opencode`.

```text
1. $ git diff --stat
 demo/index.php      | 51 +++++++++++++++++++++++++++++++++++++++++++++------
 docs/TIMELINE.md    |  1 +
 src/SyncEngine.php  | 33 +++++++++++++++++++++++++++++++++
 tests/test_demo.php | 17 ++++++++---------
 tests/test_sync.php |  3 ++-
 5 files changed, 89 insertions(+), 16 deletions(-)
2. $ php tests/test_sync.php 2>&1 | tail -1
  thrown in /root/workspaces/projects/clients/sanatory-avto/kint-b24/src/Store.php on line 24
3. $ php tests/test_demo.php 2>&1 | tail -1
ALL GREEN
4. $ bash bin/check.sh 2>&1 | tail -2

GATE: FAILED (2 check group(s) red)
5. $ sqlite3 -readonly /var/lib/kint-b24/sync.db "select value from sync_state where key='sync:last_booking_date';"
2026-11-28
6. $ git diff -- src/SyncEngine.php | head -60
+        if (!$dryRun && $maxBookingDate !== '') {
+            $this->store->saveState('sync:last_booking_date', $maxBookingDate);
+        }
```

`sync` получил `Store: cannot create database directory: .`, а `cli` не смог создать каталог БД внутри `tests/`. Обе ошибки связаны с read-only окружением.
Фрагмент diff в п. 6 подтверждает защиту от записи при `dryRun` и пустой дате. Ассерт сравнивает значение точно с `2026-11-28`.
В `demo/index.php` даты заявок проходят календарную проверку. Для резервного значения из `sync_state` проверяется только формат, поэтому `2026-02-30` пройдёт.
