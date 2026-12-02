Изменён только [demo/index.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/demo/index.php:715). При непустом запросе обработчик сначала использует `searchDocsLocal()` и для найденных строк не загружает полный список и не вызывает обогащение. Пустой результат или ошибка индекса запускают прежний путь с `filterRows()`. Период к локальным результатам не применяется.

Проверки:

```text
$ php -l demo/index.php
No syntax errors detected in demo/index.php

$ grep -n "searchDocsLocal" demo/index.php | head -3
722:            $matches = searchDocsLocal($searchStore, $q);

$ bash bin/check.sh 2>&1 | tail -2

GATE: PASS
```

✅ Поиск сначала читает локальный индекс, а деградирует на прежний путь при пустом результате или ошибке — как проверить владельцу без терминала: запросить поиск в демо.  
Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`

⚪ Проверяет агент, потому что подтверждение отсутствия сетевых запросов в рабочем демо требует доступа к целевому сервису и отдельного наблюдения.
