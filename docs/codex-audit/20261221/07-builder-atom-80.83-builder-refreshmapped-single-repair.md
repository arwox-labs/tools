Атом 80.83 реализован в [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1688). `refreshMappedInvoices` подтверждает пакет счетов перед расчётом платёжной проекции и выполняет максимум 1 платёжный проход на сделку. При ремонте этот проход принудительный. Результат отправки платёжной проекции по-прежнему не прибавляется к счётчику ошибок.

- `php -l src/SyncEngine.php` завершился с кодом `0`. Вывод `No syntax errors detected in src/SyncEngine.php`.
- Diff относительно состояния до правки — 1 файл, +18/−4, всего 22 строки из допустимых 35.
- Вывод `grep -n` для `refreshMappedInvoices`:

```text
1691:        $mapped = $this->store->getMappedDeals(max(0, min(50, $limit)));
1713:                $repairPayments = false;
1725:                    $repairPayments = (
1744:                    if ($repairPayments) {
1747:                    $paymentFailures = $this->processPaymentsForBooking($kintId, $dealId, $repairPayments);
1748:                    if ($repairPayments) {
```

PASS
