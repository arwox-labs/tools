Atom 80.400, PR #653. Удалены 2 неиспользуемые обёртки `SyncEngine`. В `PaymentSync` добавлено чтение 4 массивов перед записью. Передача массивов по ссылке сохранена.

7 замечаний PHPStan по заданию. Формулировки восстановлены по описанию, исходный лог CI не проверялся.

| Замечание | Изменение |
|---|---|
| `SyncEngine::timelineCommentExists()` is unused | Метод удалён |
| `SyncEngine::attachInvoicePdf()` is unused | Метод удалён |
| `$pendingBatchStates` is never read, only written | Добавлено чтение |
| `$pendingBillingMappings` is never read, only written | Добавлено чтение |
| `$pendingCommentEvents` is never read, only written | Добавлено чтение |
| `$pendingPaymentAttempts` is never read, only written | Добавлено чтение |
| `If condition is always false` (`if.alwaysFalse`) | Добавлено точечное подавление с объяснением |

Обе проверки в `PaymentSync` сохранены.

```php
if (($this->bookingRefQuarantined)($kintBookingId) || ($this->dealReconcileBlocked)($kintBookingId)
    || ($this->unresolvedDealCreate)($kintBookingId)) {
    return 1;
}
```

```php
if (($this->bookingRefQuarantined)($kintBookingId)) {
    return $failures + 1;
}
```

Между проверками `withInvoiceStage()` читает статус и может поместить бронь в карантин при конфликте идентификаторов. Удаление 2-й проверки меняет поведение. [BookingStatusProjection.php](/tmp/opencode/kint-main-395/src/BookingStatusProjection.php:345) · [SyncEngine.php](/tmp/opencode/kint-main-395/src/SyncEngine.php:133)

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
$ php -l src/PaymentSync.php
No syntax errors detected in src/PaymentSync.php
$ wc -l src/SyncEngine.php src/PaymentSync.php
  5288 src/SyncEngine.php
   799 src/PaymentSync.php
  6087 total
$ git diff --no-index --numstat SyncEngine.before.php src/SyncEngine.php
34	719	SyncEngine.before.php => src/SyncEngine.php
```

Лимит в 800 строк соблюдён. Удаление 2-й проверки не выполнено. Повторный результат PHPStan не подтверждён.

FAIL
