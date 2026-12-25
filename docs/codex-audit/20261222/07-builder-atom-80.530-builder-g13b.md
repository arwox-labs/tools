Атом 80.530 реализован. `SyncEngine::processBooking` сохранил исходную `protected`-сигнатуру и делегирует в `BookingSyncFlow`. Чистое сокращение движка — 114 строк. Изменены 2 файла в `src/`, исходник сохранён в `SyncEngine.before.php`.

Строка 13 плана 80.463, фрагмент:

> Счета и платежи остаются самостоятельными шагами тика.

В `tests/test_sync.php` вызовы `ReflectionMethod` обращаются к `syncDealProductRows`, `attachInvoicePdf`, `timelineCommentId`, `processInvoicesForBooking`, `timelineCommentExists` и `cheapSignature`. Все 6 методов сохранены. Обращений к `processBooking` через `ReflectionMethod` не найдено.

`BookingSyncFlow.php` совпадает с `reb13a` побайтно. В движке 11 привязок переведены на `DealProjection`, а `bookingNumber` привязан после инициализации `BookingRegistryWindow`. Вызов соответствует 80.503 §2, привязка номера — 80.522 §5.

```php
bookingNumber: $this->bookingRegistryWindow::bookingNumber(...),

// @param \Closure(array, string, ?array, bool): array $withKintStatusStage
$fields = ($this->withKintStatusStage)($fields, $kintId, $statusForStage, $dealId === null);
```

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
$ php -l src/BookingSyncFlow.php
No syntax errors detected in src/BookingSyncFlow.php
$ wc -l src/SyncEngine.php src/BookingSyncFlow.php
 1590 src/SyncEngine.php
  227 src/BookingSyncFlow.php
 1817 total
$ git diff --no-index --numstat SyncEngine.before.php src/SyncEngine.php
34	148	SyncEngine.before.php => src/SyncEngine.php
```

База взята из предоставленного экспорта. SHA локально не подтверждён: Git не распознал каталог как репозиторий. Тесты и обращения к KINT не запускались.

PASS
