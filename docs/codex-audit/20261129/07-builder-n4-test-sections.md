Изменён только `tests/test_demo.php`: проверка теперь называется «the card popup keeps the six documented sections» и требует точный список из шести секций в заданном порядке.

- `php tests/test_demo.php` → `500 passed, 0 failed, 33 skipped`; exit code 0.
- `bash bin/check.sh` → `GATE: PASS`; exit code 0.
- `wc -l tests/*.php | tail -1` → `8995 total`.

Бюджет соблюдён, прирост строк — 0.
