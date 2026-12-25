**Что сделано.** Перенесены 18 методов в [BookingRegistryWindow.php](/tmp/opencode/reb12b/src/BookingRegistryWindow.php). В [SyncEngine.php](/tmp/opencode/reb12b/src/SyncEngine.php) сохранены 6 делегатов с исходными сигнатурами. `DealProjection` вызывает `clearParkedDealError` через делегат движка. Исходник сохранён в [SyncEngine.before.php](/tmp/opencode/reb12b/SyncEngine.before.php).

**Что это значит.** Сверка тел всех 18 методов после нормализации привязок подтвердила сохранение `array &$seen`, границ окна и порядка повторов. В классе из `reb12a` единственное изменение реализации — `bookingNumber` сделан статическим, как в исходном движке.

[Строка 12 плана 80.463](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.463-designer-batch-plan.md:24)

> **12 → `src/BookingRegistryWindow.php`**, 18 | `waitingBookingDeferred`, `tightBookingSelection`, `advanceReservedDeal`, `refreshRegistryBookings`, `advanceRegistryDeal`, `saveRegistryRetry`, `deferBookingBudget`, `clearParkedDealError`, `maxBookingDate`, `fetchBookings`, `bookingNumber`, `fetchBookingByRef`, `exclusiveEnd`, `syncFromDate`, `fetchBookingByNumberWide`, `widePeriodChunks`, `bookingDocumentFields`, `bookingDocument` | Начала блоков 673, 1776, 2761. Сохранить `array &$seen`, границы окна, порядок повторов, `protected fetchBookings`, `public fetchBookingByRef`, `protected bookingDocumentFields`. Переключить вызов `clearParkedDealError` из группы 11 через привязку в движке.

`ReflectionMethod` для `SyncEngine` в `tests/` обращается к `syncDealProductRows` (717), `attachInvoicePdf` (997), `timelineCommentId` (1017), `processInvoicesForBooking` (1038), `timelineCommentExists` (1692) и `cheapSignature` (3747). Все 6 вне группы 12. [test_sync.php](/tmp/opencode/reb12b/tests/test_sync.php:717)

**Итог.** Класс занимает 689 из допустимых 800 строк. Движок сократился на 530 строк. Изменены 2 исходных PHP-файла и создан разрешённый снимок. SHA экспорта предоставлен в задании, локальная Git-метаинформация отсутствует. Тесты, обращения к КИНТ и Git-мутации не выполнялись.

```text
$ git diff --no-index --numstat /tmp/opencode/reb12a/SyncEngine.before.php /tmp/opencode/reb12a/src/SyncEngine.php
77	625	/tmp/opencode/reb12a/{SyncEngine.before.php => src/SyncEngine.php}
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
$ php -l src/BookingRegistryWindow.php
No syntax errors detected in src/BookingRegistryWindow.php
$ wc -l src/SyncEngine.php src/BookingRegistryWindow.php
  1704 src/SyncEngine.php
   689 src/BookingRegistryWindow.php
  2393 total
$ git diff --no-index --numstat SyncEngine.before.php src/SyncEngine.php
74	604	SyncEngine.before.php => src/SyncEngine.php
```

PASS
