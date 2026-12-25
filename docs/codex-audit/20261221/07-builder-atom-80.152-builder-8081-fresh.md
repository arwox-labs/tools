Атом 80.152 реализован на `main` (`20daafaa`). Изменён только [src/SyncEngine.php](/tmp/opencode/kint-fresh/src/SyncEngine.php:1526). В `syncBooking` счета записываются до обработки платежей. Если после `flushBatches()` есть неподтверждённые записи, метод прерывается до обработки платежей. Второй вызов `flushBatches()` и его проверка сохранены. Влияния на KINT нет.

Артефакт 80.81 найден под именем [07-builder-atom-80.81-builder-syncbooking-order.md](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.81-builder-syncbooking-order.md). Он фиксирует исходный объём `+9/−1` и порядок вызовов:

```text
1531:                        $this->processInvoicesForBooking($kintId, $dealId, $invoiceCount, $pdfCount);
1533:                    $unconfirmed = $this->flushBatches();
1537:                    $paymentCount = $this->pushStep('payments', $number, fn(): int => $this->processPaymentsForBooking($kintId, $dealId));
1538:                    $unconfirmed = $this->flushBatches();
```

Якорь свежей базы виден в контексте diff. После правки весь блок совпадает с блоком в исходнике 80.81, `diff -u` завершился с кодом `0` и пустым выводом.

```diff
@@ -1526,6 +1526,10 @@ class SyncEngine
                     $this->pushStep('invoices', $number, function () use ($kintId, $dealId, &$invoiceCount, &$pdfCount): void {
                         $this->processInvoicesForBooking($kintId, $dealId, $invoiceCount, $pdfCount);
                     });
+                    $unconfirmed = $this->flushBatches();
+                    if ($unconfirmed > 0) {
+                        throw new \RuntimeException("booking[$kintId] has $unconfirmed unconfirmed batched writes");
+                    }
                     $paymentCount = $this->pushStep('payments', $number, fn(): int => $this->processPaymentsForBooking($kintId, $dealId));
                     $unconfirmed = $this->flushBatches();
                     if ($unconfirmed > 0) {
```

`php -l src/SyncEngine.php` завершился с кодом `0`.

```text
No syntax errors detected in src/SyncEngine.php
```

`git diff --numstat HEAD -- src/SyncEngine.php` подтвердил `+4/−0` при лимите 80 строк.

```text
4	0	src/SyncEngine.php
```

PASS
