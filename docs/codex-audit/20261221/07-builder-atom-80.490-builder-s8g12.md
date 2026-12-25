КИНТ: живых запросов не было. Атом `80.490` реализован.

**Что сделано**

Перенесены 18 методов в [BookingRegistryWindow.php](/tmp/opencode/pack3/g12/src/BookingRegistryWindow.php). На каждый `SyncEngine` создаётся 1 экземпляр. Проверено совпадение 18/18 тел после нормализации вызовов зависимостей. Сохранены передача `$seen` по ссылке и сигнатуры и видимость 3 делегатов. Среди исходников изменились только 2 разрешённых файла. Исходник сохранён в [SyncEngine.before.php](/tmp/opencode/pack3/g12/SyncEngine.before.php).

Строка 12 решения [80.462](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.462-designer-g2-ruling.md:33):

> 12 | `src/BookingRegistryWindow.php` | 18 | Начала блоков — `waitingBookingDeferred` 673, `maxBookingDate` 1776, `bookingDocumentFields` 2761. Сохранить `refreshRegistryBookings(..., &$seen)`, границы окна, порядок повторов и видимость входов `fetchBookings`, `fetchBookingByRef`, `bookingDocumentFields`.

Свежие якоря в исходнике → новом файле: `waitingBookingDeferred` 695 → 86, `maxBookingDate` 1798 → 394, `bookingDocumentFields` 2783 → 641.

**Что это значит**

Совпадений группы 12 с `ReflectionMethod` в `tests/` нет. В `test_sync.php` найдены `stayDays` (564), `syncDealProductRows` (717), `attachInvoicePdf` (997), `timelineCommentId` (1017), `processInvoicesForBooking` (1038), `timelineCommentExists` (1692), `cheapSignature` (3747). [test_sync.php](/tmp/opencode/pack3/g12/tests/test_sync.php:564)

**Итог**

Новый файл занимает 689 из 800 допустимых строк. `SyncEngine.php` сократился на 542 строки. PHPMD завершился с кодом `0`. Все 13 диагностик PHPStan совпали с существующим baseline. Тесты не запускались.

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
$ php -l src/BookingRegistryWindow.php
No syntax errors detected in src/BookingRegistryWindow.php
$ wc -l src/SyncEngine.php src/BookingRegistryWindow.php
  3468 src/SyncEngine.php
   689 src/BookingRegistryWindow.php
  4157 total
$ git diff --no-index --numstat SyncEngine.before.php src/SyncEngine.php
76	618	SyncEngine.before.php => src/SyncEngine.php
```

PASS
