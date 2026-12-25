Атом 80.27 реализован в [src/SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1522). При положительном `dealId` счета, платежи и общий `flushBatches()` выполняются под `withBillingLock`. При `null` или `dealId <= 0` выполняется 1 сброс вне блокировки. Проверка неподтверждённых записей есть в обеих ветках. Ранний возврат dry-run, внешняя блокировка и счётчики сохранены. Изменение не затрагивает обращения к КИНТ.

`php -l src/SyncEngine.php` завершился с кодом `0`:

```text
No syntax errors detected in src/SyncEngine.php
```

`grep -n "withBillingLock\|function syncBooking\|unconfirmed batched writes" src/SyncEngine.php`:

```text
195:    public function syncBookings(
1475:    public function syncBooking(string $number, bool $dryRun = false, ?array $booking = null, mixed $heldLock = null): array
1523:                $this->withBillingLock($kintId, $dealId, function () use ($kintId, $dealId, $number, &$invoiceCount, &$pdfCount, &$paymentCount): void {
1530:                        throw new \RuntimeException("booking[$kintId] has $unconfirmed unconfirmed batched writes");
1536:                    throw new \RuntimeException("booking[$kintId] has $unconfirmed unconfirmed batched writes");
1572:    private function withBillingLock(string $ref, int $dealId, callable $work): mixed
1644:                $failures += (int)$this->withBillingLock($ref, $dealId, function () use ($ref, $dealId): int {
1674:                $this->withBillingLock($kintId, $dealId, function () use ($kintId, $dealId, $emptyBillingValues, &$failures): void {
1737:                $this->withBillingLock($ref, $dealId, function () use ($ref, $dealId): void {
5134:    private function syncBookingProductRows(string $kintBookingId, ?int $dealId, ?array $document): void
```

`git -C /tmp/opencode/kint-b24-lego diff --stat -- src/SyncEngine.php`:

```text
 src/SyncEngine.php | 109 +++++++++++++++++++++++++++++++++++++++++------------
 1 file changed, 85 insertions(+), 24 deletions(-)
```

Статистика Git включает правки, существовавшие до атома. Сверка с исходным содержимым файла выделила правку 80.27:

```text
Baseline blob verified: 7cd24a1c74416f24c45388df825190848a50d45c
src/SyncEngine.php: 14 insertions, 7 deletions in atom 80.27
```

PASS
