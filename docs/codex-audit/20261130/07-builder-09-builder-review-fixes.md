✅ `last_booking_date` теперь сохраняется только при обычном запуске и валидной найденной дате; demo применяет строгую проверку даты; тест сверяет точное значение `2026-11-28`.

✅ Проверки — `php tests/test_sync.php 2>&1 | tail -1` → `ALL GREEN`; `php tests/test_demo.php 2>&1 | tail -1` → `ALL GREEN`; `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`.

✅ Дата в целевой БД — `SYNC_FROM_DATE=2026-11-26 timeout 300 php bin/sync.php --only=bookings >/dev/null 2>&1; sqlite3 -readonly /var/lib/kint-b24/sync.db "select value from sync_state where key='sync:last_booking_date';"` → `2026-11-28`.

✅ Diff атома содержит только три заданных файла — `git diff --stat -- src/SyncEngine.php demo/index.php tests/test_sync.php` → `3 files changed, 80 insertions(+), 7 deletions(-)`.

⚪ Проверяет агент: общий `git status` также показывает ранее существовавшие изменения в `docs/TIMELINE.md`, `tests/test_demo.php` и `.agent-work/`, которые я не менял.
