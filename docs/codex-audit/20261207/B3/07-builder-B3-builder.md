## Что сделано

В `src/SyncEngine.php` проверка ID через `singleB24Id()` теперь выполняется после добавления компании и реквизита. При исключении пишется `reason=add_without_id`, а состояние `pending` не переводится в `done`.

## Что это значит

Намерение создать запись не закрывается, если ответ `add` не содержит положительный ID. Изменён только файл `src/SyncEngine.php`.

## Итог

Реализовано. Все 4 заданные проверки прошли:

- `php -l src/SyncEngine.php` → `No syntax errors detected in src/SyncEngine.php`
- `grep -c "reason=add_without_id" src/SyncEngine.php` → `2`
- `php tests/test_sync.php` → `=== Results: 417 passed, 0 failed ===` / `ALL GREEN`
- `bash bin/check.sh` → `GATE: PASS`

✅ Проверки добавления компании и реквизита применены — владельцу без терминала проверить нельзя: это внутренняя логика синхронизации.  
Доказательство: `bash bin/check.sh` → `GATE: PASS`

⚪ Проверяет агент, потому что требуется запуск проекта: `php tests/test_sync.php` → `=== Results: 417 passed, 0 failed ===` / `ALL GREEN`

### Дальнейшие шаги

- Лиду принять атом по его процедуре; коммит не создавал.
