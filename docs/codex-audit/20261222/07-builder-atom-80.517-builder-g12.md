Атом 80.517 реализован. Перенёс 18 методов в [BookingRegistryWindow.php](/tmp/opencode/reb12a/src/BookingRegistryWindow.php). Сохранил `array &$seen`, границы окна, порядок повторов и привязку `clearParkedDealError` в `confirmDeal`. В [SyncEngine.php](/tmp/opencode/reb12a/src/SyncEngine.php) остались 3 делегата с исходными сигнатурами. Исходник сохранён в [SyncEngine.before.php](/tmp/opencode/reb12a/SyncEngine.before.php).

**Строка 12 плана**

> `waitingBookingDeferred`, `tightBookingSelection`, `advanceReservedDeal`, `refreshRegistryBookings`, `advanceRegistryDeal`, `saveRegistryRetry`, `deferBookingBudget`, `clearParkedDealError`, `maxBookingDate`, `fetchBookings`, `bookingNumber`, `fetchBookingByRef`, `exclusiveEnd`, `syncFromDate`, `fetchBookingByNumberWide`, `widePeriodChunks`, `bookingDocumentFields`, `bookingDocument` | Начала блоков 673, 1776, 2761. Сохранить `array &$seen`, границы окна, порядок повторов, `protected fetchBookings`, `public fetchBookingByRef`, `protected bookingDocumentFields`. Переключить вызов `clearParkedDealError` из группы 11 через привязку в движке.

В `tests/` найдено 9 вызовов `ReflectionMethod`. Для `SyncEngine` указаны `syncDealProductRows`, `attachInvoicePdf`, `timelineCommentId`, `processInvoicesForBooking`, `timelineCommentExists`, `cheapSignature`. Остальные обращаются к `backoffSeconds`, `buildUrl` и `stayDays`. Совпадений со строкой 12 нет.

Дельта движка в эталоне `pack3/g12`:

```text
77	625	/tmp/opencode/pack3/g12/{SyncEngine.before.php => src/SyncEngine.php}
```

При адаптации сохранил актуальную привязку к `ContactSync::resolveNewDealContacts` и отложенные вызовы из конструкторных колбэков.

**Результаты проверок**

```text
No syntax errors detected in src/SyncEngine.php
No syntax errors detected in src/BookingRegistryWindow.php
  2232 src/SyncEngine.php
   689 src/BookingRegistryWindow.php
  2921 total
77	625	SyncEngine.before.php => src/SyncEngine.php
```

Движок сократился на 548 строк. Изменены 2 файла в `src/` и создана оговорённая копия исходника. Тесты, CI и обращения к KINT не выполнялись.

PASS
