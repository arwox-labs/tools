### Что сделано

Добавлен `BookingRegistry` с 3 вынесенными методами. `SyncEngine` делегирует ему вызовы, передавая `Config` и callback `statusEnumId`. Изменены только [BookingRegistry.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/BookingRegistry.php) и [SyncEngine.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php). KINT не затрагивался.

### Что это значит

`SyncEngine.php` содержит 2870 строк. Проверка синтаксиса PHP и `git diff --check` прошли. Единственный запуск `bash bin/check.sh` завершился с кодом 1: PHPStan обнаружил новую ошибку; гейт вывел `phpstan: [ERROR] Found 1 error`, но не показал её подробности. Остальные перечисленные гейтом группы проверки прошли.

`git diff --stat` показывает отслеживаемый файл `SyncEngine.php`; новый `BookingRegistry.php` отображается отдельно как неотслеживаемый. Гейт красный, поэтому результат заблокирован.

### Итог

⚪ Проверяет агент, потому что требуется исправить ошибку PHPStan и повторно пройти гейт.

Доказательство: `bash bin/check.sh` → `GATE: FAILED (1 check group(s) red)`; `wc -l src/SyncEngine.php` → `2870 src/SyncEngine.php`.

**Вердикт: заблокировано.**
