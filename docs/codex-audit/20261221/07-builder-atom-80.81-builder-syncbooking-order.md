Атом 80.81 реализован в [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1529). Внутри billing lock `syncBooking` подтверждает запись счетов до расчёта платежей. Если после первого `flushBatches()` остались неподтверждённые записи, метод выбрасывает `RuntimeException` до вызова `processPaymentsForBooking()`.

`php -l src/SyncEngine.php` завершился с кодом `0` и вернул `No syntax errors detected in src/SyncEngine.php`. Вывод `grep` подтверждает порядок вызовов:

```text
1531:                        $this->processInvoicesForBooking($kintId, $dealId, $invoiceCount, $pdfCount);
1533:                    $unconfirmed = $this->flushBatches();
1537:                    $paymentCount = $this->pushStep('payments', $number, fn(): int => $this->processPaymentsForBooking($kintId, $dealId));
1538:                    $unconfirmed = $this->flushBatches();
```

Относительно состояния до правки изменён 1 файл, `+9 / −1`, всего 10 строк при лимите 30. Влияние на KINT отсутствует.

PASS
