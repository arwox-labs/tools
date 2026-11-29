Атом A6 выполнен. KINT не затрагивал; изменения по задаче внесены только в `demo/index.php` и `tests/test_demo.php`.

Открытая вкладка обновляет данные каждые 180 секунд и при возвращении в видимую область. Обновление пропускается, если открыта модалка или курсор находится в поле поиска; позиция прокрутки сохраняется. Проверка B24 теперь учитывает `AUTO_REFRESH_MS`, массив по-прежнему содержит 12 условий.

Проверки:

```text
php -l demo/index.php
No syntax errors detected in demo/index.php

grep -c "AUTO_REFRESH_MS\|visibilitychange" demo/index.php
3

php tests/test_demo.php 2>&1 | tail -2
  - rowmeta payment equals demoPaymentStatus(billed, paid)
ALL GREEN

wc -l tests/*.php | tail -1
  9000 total

bash bin/check.sh 2>&1 | tail -1
GATE: PASS
```

`git diff --check` завершился без замечаний. В исходном diff `demo/index.php` уже было изменение TTL с 120 на 300 секунд; я его не вносил и сохранил. Также в рабочем дереве остаются посторонние изменения `demo/lib.php` и `.agent-work/codex-role.lock`; их не трогал. Коммит и GitHub-доставка не выполнялись по вашему указанию.
