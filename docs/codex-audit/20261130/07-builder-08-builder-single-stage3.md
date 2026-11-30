Атом выполнен. KINT не затрагивал. Удалены `stageId()`, `dealStageMapping()` и присвоение `STAGE_ID` при маппинге заявки. `stageForBooking()` не менялся.

✅ Убран второй путь стадии в трёх файлах — владельцу проверить без терминала нельзя: это проверка кода агентом.  
Доказательство: `grep -rn "stageId(\|dealStageMapping(" src bin demo tests | wc -l` → `0`

✅ Тесты прошли.  
Доказательство: `php tests/test_sync.php 2>&1 | tail -1` → `ALL GREEN`; `php tests/test_demo.php 2>&1 | tail -1` → `ALL GREEN`

✅ Общий gate прошёл; размер тестов — 8997 строк.  
Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`; `wc -l tests/*.php | tail -1` → `8997 total`

⚪ Изменения проверяет агент, потому что владельцу недоступна проверка diff без терминала.  
Доказательство: `git diff --stat` → целевые `src/FieldMapper.php`, `tests/test_sync.php`, `tests/test_demo.php` и существующая правка `bin/audit-full.php` — не тронута.
