KINT не затрагивал. Изменил только `tests/test_demo.php`: ожидание секций теперь включает «Поля B24», а проверка паритета сверяет 12 условий. Проверку отсутствия `innerHTML` ограничил функцией `renderCard`, чтобы она относилась именно к карточке.

Проверки:

- `php tests/test_demo.php` — `=== Results: 500 passed, 0 failed, 33 skipped ===`, `ALL GREEN`
- `bash bin/check.sh` — `GATE: PASS`
- `wc -l tests/*.php | tail -1` — `8994 total` (лимит соблюдён)
