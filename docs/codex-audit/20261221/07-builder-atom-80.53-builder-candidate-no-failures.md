Атом 80.53 реализован. В `processInvoicesForBooking` запись в `pendingInvoiceAttempts` теперь требует `$failures === 0`. Предшествующий `unset`, отправляемые поля и команды сохранены. [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5120)

`php -l`, `grep` и проверка diff завершились с кодом `0`. Условие найдено ровно 1 раз.

```text
No syntax errors detected in src/SyncEngine.php
5120:            if ($failures === 0 && $rows !== [] && count($rows) === count($valid) && $invoicedTotal !== null) {
Atom diff: 1 insertion, 1 deletion; src/SyncEngine.php only.
```

PASS
