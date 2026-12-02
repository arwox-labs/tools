Обработку платежных и счетных событий при незаданном `BILLING_EVENTS_FROM` ограничил датой `2026-12-03`. Тестовые документы, для которых ожидаются комментарии, перевёл на `2026-12-05`; метки проверок не менял. В `test_sync.php` осталось ровно 9000 строк.

Проверки:

1. `php -l src/SyncEngine.php tests/test_sync.php` → `No syntax errors detected in src/SyncEngine.php tests/test_sync.php`
2. `php tests/test_sync.php 2>&1 | tail -2` → `=== Results: 372 passed, 0 failed ===` / `ALL GREEN`
3. `cat tests/*.php | wc -l` → `9000`
4. `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`

✅ Граница событий по умолчанию включена с `2026-12-03` — проверка владельцем без терминала: отсутствует; результат проверяет агент.  
Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`

Работал только в двух файлах задания. Незакоммиченные правки, существовавшие в рабочем дереве до задачи, сохранены; commit не создавал.
