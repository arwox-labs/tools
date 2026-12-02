Изменены только `demo/lib.php` и `demo/index.php`: поиск игнорирует период при непустом запросе, ищет по указанным полям и дополняет выдачу данными из реестра и B24. Добавлена дедупликация по `ID` и безопасная подсветка совпадений в номере и договоре. KINT не затрагивал.

Проверки:

```text
$ php -l demo/lib.php demo/index.php
No syntax errors detected in demo/lib.php
No syntax errors detected in demo/index.php

$ php -r 'require "autoload.php"; require "demo/lib.php"; $rows=[["ID"=>"a","Number"=>"О-26/02721","Date"=>"2026-12-02"]]; echo count(filterRows($rows,["from"=>"2026-11-23","to"=>"2026-12-01"],"02721")),"\n";'
1

$ bash bin/check.sh 2>&1 | tail -2

GATE: FAILED (1 check group(s) red)
```

Единственный оставшийся сбой demo-набора — `period and query apply together`: это старое ожидание, противоречащее новому требованию игнорировать период при поиске. Тест менять нельзя по заданному ограничению файлов. Полный вывод набора: `=== Results: 502 passed, 1 failed, 35 skipped ===`. `git diff --check` прошёл без вывода; diff затрагивает два разрешённых файла.

⚪ Гейт проверяет агент, потому что он запускается в терминале; результат проверки — `bash bin/check.sh 2>&1 | tail -2` → `GATE: FAILED (1 check group(s) red)`.
