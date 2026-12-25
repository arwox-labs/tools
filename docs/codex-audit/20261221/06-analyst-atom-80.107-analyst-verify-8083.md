Проверка Atom 80.107: **гипотеза подтверждена**. В `refreshMappedInvoices` сохранён лимит `min(50, limit)`, платёжная проекция вызывается 1 раз на ветку сделки и только после обработки и подтверждения пакета счетов. Ошибки платежей прибавляются отдельно и только при `repairPayments`.

Цитаты из [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1691):

```php
$mapped = $this->store->getMappedDeals(max(0, min(50, $limit)));
```

```php
$unconfirmed = $this->flushBatches();
$failures += $unconfirmed;

if ($invoiceFailures === 0 && $unconfirmed === 0) {
    // ...
    $paymentFailures = $this->processPaymentsForBooking($kintId, $dealId, $repairPayments);
    if ($repairPayments) {
        $failures += $paymentFailures;
    }
}
```

Проверка `php -l /tmp/opencode/kint-b24-lego/src/SyncEngine.php`: `No syntax errors detected`.

PASS
