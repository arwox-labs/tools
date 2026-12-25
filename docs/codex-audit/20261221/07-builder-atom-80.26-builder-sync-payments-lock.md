Атом 80.26 реализован в [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1714). Для каждой строки `processPaymentsForBooking()` и `flushBatches()` выполняются под `withBillingLock()`. Сброс вызывается в `finally` внутри блокировки. Возврат `processPaymentsForBooking()` по-прежнему игнорируется, внешний `catch` увеличивает `$failures` на 1 и сохраняет прежнее сообщение. Порядок обработки, журналы начала и завершения и возврат `syncPayments()` сохранены.

Атом изменил только `syncPayments()`. Список файлов в `git status` совпал с исходным. Все 3 команды завершились с кодом `0`. Тесты не запускались, обращения к KINT не выполнялись.

`php -l src/SyncEngine.php`

```text
No syntax errors detected in src/SyncEngine.php
```

`grep -n "withBillingLock\|function syncPayments\|flushBatches" src/SyncEngine.php`

```text
526:        $unconfirmedWrites = $this->flushBatches();
534:            $unconfirmedWrites += $this->flushBatches();
1528:            $unconfirmed = $this->flushBatches();
1565:    private function withBillingLock(string $ref, int $dealId, callable $work): mixed
1637:                $failures += (int)$this->withBillingLock($ref, $dealId, function () use ($ref, $dealId): int {
1641:                        $this->flushBatches();
1708:                $this->flushBatches();
1714:    public function syncPayments(): int
1726:                $this->withBillingLock($ref, $dealId, function () use ($ref, $dealId): void {
1730:                        $this->flushBatches();
6024:    public function flushBatches(): int
```

`git -C /tmp/opencode/kint-b24-lego status --porcelain`

```text
 M src/FieldMapper.php
 M src/Store.php
 M src/SyncEngine.php
?? src/SearchText.php
```

PASS
