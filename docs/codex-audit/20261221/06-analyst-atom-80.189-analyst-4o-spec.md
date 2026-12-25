## Вердикт: гипотеза подтверждена

В `/tmp/opencode/kint-fresh` `HEAD` — `298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67`. В рабочей копии есть незакоммиченные изменения `SyncEngine.php` около строки 2817; они не затрагивают рассматриваемые участки.

### Якоря текущего кода

`refreshMappedInvoices` обрабатывает ограниченное число mappings, увеличивая `processed` для каждой строки, и создаёт `repairPayments` внутри callback, выполняемого под billing lock:

```php
1722        foreach ($mapped as $row) {
1723            $processed++;
1724            $kintId = (string)$row['kint_id'];
1725            $dealId = (int)$row['b24_id'];
1726            try {
1727                $this->withBillingLock($kintId, $dealId, function () use ($kintId, $dealId, $emptyBillingValues, &$failures): void {
...
1740                $repairPayments = false;
...
1752                    $repairPayments = (
1753                        ($paidTotalNonZero && $paymentIdEmpty)
1754                        || (in_array($paidTotal, $emptyBillingValues, true)
1755                            && in_array($deal['UF_CRM_KINT_PAID_AMOUNT'] ?? null, $emptyBillingValues, true))
1756                    )
1757                        && ($this->store->getState("payments-cheap:$kintId") ?? '') !== '';
```

Текущий ремонтный проход: invoice flush и его результат уже учитываются; платежный процессор вызывается ровно 1 раз, а его `int` прибавляется к `$failures` только при `repairPayments`. Финальный flush находится в `finally` внутри lock, но его результат сейчас отбрасывается:

```php
1760                $invoiceFailures = $this->processInvoicesForBooking($kintId, $dealId);
1761                $failures += $invoiceFailures;
...
1764                $unconfirmed = $this->flushBatches();
1765                $failures += $unconfirmed;
...
1767                if ($invoiceFailures === 0 && $unconfirmed === 0) {
...
1774                    $paymentFailures = $this->processPaymentsForBooking($kintId, $dealId, $repairPayments);
1775                    if ($repairPayments) {
1776                        $failures += $paymentFailures;
1777                    }
1778                }
1779                $this->store->touchMappedDeal($kintId);
1780                    } finally {
1781                        $this->flushBatches();
1782                    }
1783                });
1784            } catch (\Throwable $e) {
1785                $failures++;
1786                $this->store->warn("map refresh booking[{$row['kint_id']}] failed: " . $e->getMessage());
```

Возвращаемое значение платежного процессора смешанное: `1` означает как блокировку брони, так и наличие полей проекции для отправки; `0` может означать неизменившуюся проекцию. Исключения при обработке ловятся внешним `catch`.

```php
5629    protected function processPaymentsForBooking(string $kintBookingId, int $dealId, bool $force = false): int
5630    {
5631        $this->assertWritable();
5632        if ($this->bookingRefQuarantined($kintBookingId) || $this->dealReconcileBlocked($kintBookingId)
5633            || $this->unresolvedDealCreate($kintBookingId)) {
5634            return 1;
...
5658        if ($this->unchangedBilling($key, $sig, "payment[booking=$kintBookingId] unchanged (cheap), skip")) {
5659            return 0;
...
5666        $fields = $this->queuePaymentProjection($kintBookingId, $dealId, $status, $force);
...
5670        return $fields === [] ? 0 : 1;
```

80.78 задаёт для 4o сохранение лимита, ротации и одного полного прохода, исправление счёта ошибок и учёт финального flush. 80.134 помечает 4o как ожидающий. Артефакт 80.170 отдельно подтверждает неоднозначность `int`-результата; его старые номера строк не использовались как номера текущего checkout.

### Точный минимальный diff-план

```diff
--- a/src/SyncEngine.php
+++ b/src/SyncEngine.php
@@ -1771,11 +1771,8 @@
                     if ($repairPayments) {
                         $this->store->info("billing-reconcile[booking=$kintId] forcing payment refresh");
                     }
-                    $paymentFailures = $this->processPaymentsForBooking($kintId, $dealId, $repairPayments);
-                    if ($repairPayments) {
-                        $failures += $paymentFailures;
-                    }
+                    $this->processPaymentsForBooking($kintId, $dealId, $repairPayments);
                 }
                 $this->store->touchMappedDeal($kintId);
                     } finally {
-                        $this->flushBatches();
+                        $failures += $this->flushBatches();
                     }
```

Подсчёт: **2 добавленные + 4 удалённые = 6 изменённых строк**, net **−2**. Вызывать процессор безусловно внутри существующего условия сохранено; `$repairPayments` по-прежнему передаётся как `force`. Lock, лимит, порядок, invoice flush и внешний подсчёт исключений не меняются. Ненулевой результат процессора больше не трактуется как ошибка; итог финального flush прибавляется к общим ошибкам.

### Допущения и риски для проверки

- Предполагается, что каждое ненулевое значение `flushBatches()` следует учитывать как ошибку refresh; код описывает его как число неподтверждённых alias.
- При исключении из обработки внешний `catch` добавит 1, а финальный flush отдельно добавит число неподтверждённых alias. Ревьюеру следует подтвердить, что это желаемый раздельный учёт ошибки обработки и неудачной доставки.
- Проверить, что изменение не затрагивает число вызовов `processPaymentsForBooking`, границу billing lock и последовательность flush; сверить изменённый объём с лимитом атома.

PASS
