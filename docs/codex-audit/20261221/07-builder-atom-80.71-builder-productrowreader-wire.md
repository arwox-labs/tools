Атом 80.71 реализован. [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:2735) вызывает `ProductRowReader::read($dealId)` внутри `readWithTelemetry()` с прежними параметрами. Обработка ошибок, ручных строк, SET и `written:` сохранена. Некорректный список теперь фиксируется телеметрией как ошибка чтения. KINT не затронут.

- Diff относительно состояния до правки — `+1 −4`, всего 5 строк в `SyncEngine.php`.
- `grep` подтвердил, что в `SyncEngine.php` осталась только метка телеметрии. Прямой GET и проверка формата находятся в [ProductRowReader.php](/tmp/opencode/kint-b24-lego/src/ProductRowReader.php:15).
- `php -l` для обоих файлов завершился с кодом `0`.

```text
No syntax errors detected in src/ProductRowReader.php
No syntax errors detected in src/SyncEngine.php
```

PASS
