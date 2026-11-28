KINT не трогал. В `bin/report-skipped-contacts.php` добавлена сводка после таблицы с общим числом записей, количеством `no_phone`, `no_name` и прочих причин. JSON-ветка не изменена; пустой результат даст нулевые значения.

Проверки:

```text
$ php -l bin/report-skipped-contacts.php
No syntax errors detected in bin/report-skipped-contacts.php

$ php tests/test_cli.php
CLI failure, success and overlap checks passed
[PASS] skipped contacts report lists booking IDs and reasons
[PASS] cli creates missing db directory
PASS: cli number accepted for invoices step
[PASS] numbered cli flush reaches b24
[PASS] cli number unknown for invoices step exits 2
Setup partial-failure check passed
[PASS] health gate backoff grows and caps
[PASS] sync skips tick when kint is unreachable
Config quote stripping (double, single, unquoted) passed
Config empty value fails fast passed
Config unmatched quote preserved passed
Config webhook profiles (demo, prod, unknown, legacy, missing) passed
[PASS] reconcile CLI formats rows, honors --limit and masks personal data
sync.php refuses a wide window without SYNC_FROM_DATE passed
[PASS] loop respects operator lock
sync.php window-days resolution (flag > env > 30) passed

$ bash bin/check.sh
...
GATE: PASS
```

`test_cli.php` завершился с кодом 0; gate завершился с кодом 0.
