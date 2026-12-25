Атом 80.74 реализован. При пустом или неизвестном статусе брони оба пути обновления сохраняют текущую стадию сделки. Поля статуса и оплаты, переходы для распознанных статусов, обработка ошибок чтения и начальная стадия `NEW` при создании сохранены. [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:3176)

`php -l src/SyncEngine.php` завершился с кодом `0` и вывел `No syntax errors detected in src/SyncEngine.php`. Diff относительно состояния до правки затронул только `src/SyncEngine.php` — `+26/−15`, всего 41 строка при лимите 55.

Вывод `grep` для обоих путей:

```text
3176-        if ($stage !== null && ($creatingDeal || self::bookingStatusXmlId($ticket ?? '') !== 'UNKNOWN')) {
3177:            $fields['STAGE_ID'] = $stage;
3178-        }
5225-            if (self::bookingStatusXmlId($status) !== 'UNKNOWN') {
5226:                $fields['STAGE_ID'] = $stage;
5227-            }
```

`tests/` оставлен без изменений по политике, тесты не запускались. Отметка приведена здесь для отчёта, поскольку разрешена правка только `SyncEngine.php`. [bin/check.sh](/tmp/opencode/kint-b24-lego/bin/check.sh:63)

PASS
