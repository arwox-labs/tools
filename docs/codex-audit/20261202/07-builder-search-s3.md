Изменён только `demo/lib.php`: фильтры по фамилии, имени, отчеству и телефону выполняются отдельно; контакты объединяются с дедупликацией по ID. Ошибка одного запроса не прерывает остальные. По найденным контактам ищутся сделки, отбираются записи с `ORIGINATOR_ID = kint`. `ORIGIN_ID` оставлен в выборке, потому что существующая логика использует его для связи сделки с заявкой. Реестр и дальнейшая обработка сохранены.

Проверки:

```text
$ php -l demo/lib.php
No syntax errors detected in demo/lib.php

$ grep -n "LAST_NAME\|%PHONE" demo/lib.php | head -6
306:            ['%LAST_NAME' => $query],
314:                    'select' => ['ID', 'NAME', 'LAST_NAME', 'SECOND_NAME'],
327:                'filter' => ['%PHONE' => $query],
328:                'select' => ['ID', 'NAME', 'LAST_NAME', 'SECOND_NAME'],
342:                    'filter' => ['%PHONE' => $digits],
343:                    'select' => ['ID', 'NAME', 'LAST_NAME', 'SECOND_NAME'],

$ bash bin/check.sh 2>&1 | tail -2
GATE: PASS
```

✅ Раздельный поиск и обработка ошибок внесены — владелец может открыть `demo/lib.php` и проверить изменения.  
⚪ Проверяет агент, потому что запросы к Б24 не выполнялись: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`

Индекс Codebase Memory недоступен среди текущих инструментов; остальное задание выполнено без навыков и плагинов.
