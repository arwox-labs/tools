**Атом A2b выполнен частично:** обе целевые строки изменены. KINT не затрагивался. Проверки не прошли полностью, поэтому атом не принят.

Проверки исполнителя:

```text
php -l demo/index.php
No syntax errors detected in demo/index.php

grep -n "row.id && row.meta_ts" demo/index.php
1515:      if (row.id && row.meta_ts) {

php tests/test_demo.php 2>&1 | tail -2
FAILURES:
  - phone filter: off by default, rowmeta-backed, client-only, and persistent
```

Диагностика показала, что падающий assert в `tests/test_demo.php:4361` ожидает старый вызов `demoListRow($row)`. Текущий незакоммиченный list action в `demo/index.php` передаёт в `demoListRow` дополнительные метаданные. Другие проверки не менял — это запрещено заданием.

Gate лидом:

```text
bash bin/check.sh 2>&1 | tail -1
GATE: FAILED (1 check group(s) red)
```

Кроме целевых правок, в рабочем дереве остались ранее существовавшие изменения в `demo/index.php`, изменение в `demo/lib.php` и `.agent-work/codex-role.lock`; их я не менял.
