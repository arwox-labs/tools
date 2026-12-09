**Вердикт: заблокировано.** Изменил оба backfill-пути в [BookingRegistry.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/BookingRegistry.php): оплата рассчитывается по данным KINT; при исключении или отсутствии данных метод пишет предупреждение и не задаёт поле. Статус заявки продолжает браться из `GetBookingStatus`, проверки `only when empty` сохранены.

Проверка `php -l src/BookingRegistry.php` прошла: `No syntax errors detected in src/BookingRegistry.php`. Запуск `php tests/test_sync.php` завершился с `ALL GREEN` и `437 passed, 0 failed`, но в выводе **нет** требуемого `[PASS] backfill payment status comes from KINT`: два запрошенных регрессионных случая в `tests/test_sync.php` не добавлены. `bash bin/check.sh` не запускал. Поэтому критерии атома не выполнены, несмотря на общий проход имеющихся тестов.

Затронут только `src/BookingRegistry.php`; файл тестов не изменён.

### Дальнейшие шаги

- Добавить оба регрессионных случая в `tests/test_sync.php`.
- Повторить `php tests/test_sync.php` и `bash bin/check.sh`, привести требуемый вывод.
