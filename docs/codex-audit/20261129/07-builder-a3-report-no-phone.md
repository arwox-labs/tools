Изменён только [bin/report-skipped-contacts.php](/root/workspaces/projects/.worktrees/codex/kint-rep/bin/report-skipped-contacts.php): отчёт читает оба маркера, для `contact_no_phone:` выводит причину `no_phone`. Форматы вывода, код 0 при успехе и read-only подключение к БД сохранены.

Проверки:

```text
$ php -l bin/report-skipped-contacts.php
No syntax errors detected in bin/report-skipped-contacts.php

$ grep -c "contact_no_phone" bin/report-skipped-contacts.php
3

$ bash bin/check.sh
...
GATE: PASS
```
