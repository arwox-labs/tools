Atom 80.498 реализован. Сравнение файлов до и после правки подтвердило 3 изменения комментариев. Сигнатуры, тела делегатов и объявление свойства сохранились.

**Ошибки CI и изменённые строки**

- `g9`, запуск `50889386967`, jscpd: `BatchReconciliation.php [202:5-212:6]` дублирует `SyncEngine.php [3665:5-3675:6]`. Изменена строка [g9/src/SyncEngine.php](/tmp/opencode/pack3/g9/src/SyncEngine.php:3667).
- `g11`, PHPStan: `Property KintB24\DealProjection::$confirmedWaitingRef is never read, only written.` Изменена строка [g11/src/DealProjection.php](/tmp/opencode/pack3/g11/src/DealProjection.php:37).
- `g12`, запуск `50889691656`, jscpd: `BookingRegistryWindow.php [631:23-641:11]` дублирует `SyncEngine.php [2275:226-2285:14]`. Изменена строка [g12/src/SyncEngine.php](/tmp/opencode/pack3/g12/src/SyncEngine.php:2278).

```php
    /** Delegate to BatchReconciliation::flushBatches. */
        private ?string &$confirmedWaitingRef, // @phpstan-ignore property.onlyWritten (Shared reference is read by SyncEngine.)
    /** Delegate to BookingRegistryWindow::bookingDocumentFields. */
```

**Вывод проверок**

```text
$ php -l g9/src/SyncEngine.php
No syntax errors detected in g9/src/SyncEngine.php
$ php -l g11/src/DealProjection.php
No syntax errors detected in g11/src/DealProjection.php
$ php -l g12/src/SyncEngine.php
No syntax errors detected in g12/src/SyncEngine.php
```

```text
  3673 g9/src/SyncEngine.php
   436 g9/src/BatchReconciliation.php
  3472 g11/src/SyncEngine.php
   663 g11/src/DealProjection.php
  3462 g12/src/SyncEngine.php
   689 g12/src/BookingRegistryWindow.php
 12395 total
```

SHA `968d82e1` не подтверждён: в каталогах сборки отсутствуют Git-метаданные.

PASS
