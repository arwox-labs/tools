Атом 80.23 реализован. KINT не затронут.

В [syncInvoices()](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1624) обработка счетов и `flushBatches()` выполняются под `withBillingLock()` для каждой пары «бронь, сделка». `finally` вызывает сброс пакетов до снятия блокировки даже при исключении. Внешний `catch` регистрирует исключение и увеличивает счётчик на 1. Контрольная сумма файла за пределами метода совпала с исходной.

Дословный вывод 3 проверок, код выхода каждой — `0`:

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php

$ grep -n "withBillingLock\|function syncInvoices\|flushBatches" src/SyncEngine.php
526:        $unconfirmedWrites = $this->flushBatches();
534:            $unconfirmedWrites += $this->flushBatches();
1528:            $unconfirmed = $this->flushBatches();
1565:    private function withBillingLock(string $ref, int $dealId, callable $work): mixed
1624:    public function syncInvoices(): int
1637:                $failures += (int)$this->withBillingLock($ref, $dealId, function () use ($ref, $dealId): int {
1641:                        $this->flushBatches();
1708:                $this->flushBatches();
1729:                $this->flushBatches();
6018:    public function flushBatches(): int

$ git -C /tmp/opencode/kint-b24-lego status --porcelain
 M src/FieldMapper.php
 M src/Store.php
 M src/SyncEngine.php
?? src/SearchText.php
```

Статус Git совпал с исходным. `PASS` относится к 3 проверкам атома. Проверка PHPMD и проверка конкурентного выполнения выходили за рамки задания.

PASS
