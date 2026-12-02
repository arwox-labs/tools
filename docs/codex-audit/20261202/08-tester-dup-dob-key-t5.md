RESULT: PASS

Ветка: `codex/2026-12-02-dob-key`

Дословный вывод команд:

```text
$ php tests/test_sync.php 2>&1 | tail -3

=== Results: 383 passed, 0 failed ===
ALL GREEN
(exit 0)

$ php tests/test_sync.php 2>&1 | grep -c 'FAIL'
0
(exit 1)

$ bash bin/check.sh 2>&1 | tail -2

GATE: PASS
(exit 0)

$ wc -l tests/*.php | tail -1
  9000 total
(exit 0)

$ grep -c 'Физлицо_ДатаРождения' src/FieldMapper.php src/SyncEngine.php
src/FieldMapper.php:1
src/SyncEngine.php:2
(exit 0)
```

Код `1` у `grep -c` ожидаем: совпадений `FAIL` нет, хотя команда выводит `0`. Файлы не менял.
