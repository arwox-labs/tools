**Реализовано.** В `tests/test_sync.php` изменены только ожидаемые значения: 38 → 39 и `always` → `sync`. Метки assertions сохранены.

- `php tests/test_sync.php` → `=== Results: 411 passed, 0 failed ===`
- `bash bin/check.sh` → `GATE: PASS`; набор тестов — 9000 строк из 9000.
- `git diff --stat -- tests/test_sync.php` → `1 file changed, 2 insertions(+), 2 deletions(-)`.

В рабочем дереве также есть ранее существовавшие изменения в трёх других файлах; я их не менял.
