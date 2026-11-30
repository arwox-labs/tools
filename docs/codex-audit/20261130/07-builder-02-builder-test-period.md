Изменил только блок проверок дат в [tests/test_demo.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_demo.php:4293): начало теперь ожидается как `-29 days`, конец — как `today`. `$weekMonday` и `$weekSunday` в файле больше не встречаются.

Приёмка:

- `php tests/test_demo.php 2>&1 | tail -2` → `  - rowmeta payment equals demoPaymentStatus(billed, paid)` / `ALL GREEN`. Заданная строка `Results: N passed, 0 failed` не появилась.
- `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`.
- `git diff --stat` → `demo/index.php` и `tests/test_demo.php`; других файлов нет.

✅ Проверки дат обновлены — владелец может сверить изменения в `tests/test_demo.php`.  
Доказательство: `git diff --stat` → `demo/index.php | 8 ++++----`; `tests/test_demo.php | 16 +++++++---------`.
