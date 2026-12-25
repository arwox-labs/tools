## Проверка 80.131

В 80.131 указано: **«Три карточки составлены, бюджеты каждой ниже 80 строк.»** и вердикт **`PASS`**. В документе это дано как вывод, а не как отдельный блок итогового вердикта.

Предложенные якоря и бюджеты:

- **4l · 80.132:** `processPaymentsForBooking()` — строка 5644; проверка пустого payload — 5663–5665; `queuePaymentProjection()` — 5693; подавление invoice-полей при ожидающем invoice alias — 5701–5703. Бюджет: **30–50 строк суммарно**.
- **4n · 80.133:** `syncInvoices()` — 1678; обработка invoices, flush и ACK — 1694–1705; общий платёжный проход и flush — 1708–1712. Бюджет: **15–25 строк суммарно**.
- **4o · 80.134:** `refreshMappedInvoices()` — 1725; условие `repairPayments` — 1750–1768; обработка invoices, платежей и финальный flush — 1770–1792. Бюджет: **15–28 строк суммарно**.

### Сверка с текущим `SyncEngine.php`

Якоря и приведённые фрагменты совпадают с текущими строками файла:

- **4l:** `processPaymentsForBooking(...)` — 5644; пустой payload бросает `BLOCKED_PAYMENT_PAYLOAD` — 5663–5665; invoice snapshot читается по ключу `billing:invoice-rows:v1:` — 5667; `queuePaymentProjection(...)` — 5693; при pending invoice alias удаляются `Выставлено` и `ИтогоНачислено` — 5701–5703.
- **4n:** `syncInvoices()` — 1678; invoice failures и `flushBatches()` — 1694–1699; ACK проверяется для конкретного `$invoiceAlias` — 1701–1705; после ACK вызывается общий `processPaymentsForBooking()` — 1708–1712.
- **4o:** `refreshMappedInvoices()` — 1725; условие ремонта платежей — 1750–1768; invoice flush и ACK gate — 1770–1779; результат платёжной обработки учитывается только при `$repairPayments` — 1781–1787; финальный `flushBatches()` вызывается в `finally` без учёта результата — 1790–1792.

## Карта 80.140 · 4l · Узкий вход доставки агрегатов

**Goal:** Добавить узкий вход доставки платёжных агрегатов после подтверждения invoice ACK. Возвращать различимые результаты: доставлено, отложено, ошибка. Не считать наличие сформированных полей подтверждением доставки.

**Allowed files:** только `src/SyncEngine.php`.

**Contract — точные текущие anchors:**

```php
// SyncEngine.php:5644
protected function processPaymentsForBooking(string $kintBookingId, int $dealId, bool $force = false): int

// SyncEngine.php:5663–5665
if (!is_array($status) || $status === []) {
    throw new \RuntimeException('BLOCKED_PAYMENT_PAYLOAD');
}

// SyncEngine.php:5667
$snapshotRaw = (string)($this->store->getState('billing:invoice-rows:v1:' . $dealId . ':' . rawurlencode($kintBookingId)) ?? '');

// SyncEngine.php:5693
private function queuePaymentProjection(string $kintBookingId, int $dealId, array $status, bool $force = false): array

// SyncEngine.php:5701–5703
$invoiceAlias = 'invoices-' . $dealId;
if (isset($this->pendingWrites[$invoiceAlias]) || isset($this->pendingInvoiceAttempts[$invoiceAlias])) {
    unset($source['Выставлено'], $source['ИтогоНачислено']);
}
```

Использовать подтверждённый invoice snapshot и платёжную проекцию. Новый путь доставки не должен повторно вызывать обработку акцептов или комментариев ради агрегатов. Сохранить существующую семантику `pendingBatchStates` и ACK; не менять поведение остальных вызывающих сторон без согласованного результата.

**Checks:**

- `php -l src/SyncEngine.php`
- `rg -n 'processPaymentsForBooking|queuePaymentProjection|billing:invoice-rows:v1|pendingInvoiceAttempts' src/SyncEngine.php`

**Prohibitions:** Не менять другие файлы. Не добавлять тестовые файлы, БД, сеть, сервисы или секреты.

**Fail condition:** Результат не различает доставку, откладывание и ошибку; путь повторно обрабатывает акцепты или комментарии ради агрегатов; diff превышает лимит.

**Diff budget:** оценка 30–50 строк в 80.131; расчёт для карты: до 35 добавлений + до 15 удалений = **до 50 строк**, максимум **80**.

**Roadmap:**

- [ ] Найти существующий ACK/snapshot путь доставки агрегатов.
- [ ] Добавить различимый результат узкой доставки.

## Карта 80.141 · 4n · Уточнить invoice pass

**Goal:** После подтверждения нужного invoice alias вызвать узкий вход доставки из 80.140 и учесть его результат в `$failures`, не смешивая сформированные поля с подтверждённой доставкой.

**Allowed files:** только `src/SyncEngine.php`.

**Contract — точные текущие anchors:**

```php
// SyncEngine.php:1678
public function syncInvoices(): int

// SyncEngine.php:1694–1699
$invoiceFailures = $this->processInvoicesForBooking($ref, $dealId);
$failures += $invoiceFailures;
...
$unconfirmed = $this->flushBatches();
$failures += $unconfirmed;

// SyncEngine.php:1701–1705
if ($invoiceFailures > 0 || $unconfirmed > 0) {
    return;
}
if ($invoiceQueued && !$this->batchAliasSucceeded('crm.deal.update', $invoiceAlias, $this->b24->lastBatchResults())) {
    throw new \RuntimeException('Invoice update did not receive an acknowledgment');
}

// SyncEngine.php:1708–1712
try {
    $this->processPaymentsForBooking($ref, $dealId);
} finally {
    $failures += $this->flushBatches();
}
```

Сохранить billing lock, обработку invoice failures, flush и точную проверку ACK конкретного invoice alias. Вызывать узкий вход 80.140 только после ACK gate. Учесть его статусы в `$failures`, не менять независимую обработку invoice-полей и порядок ACK/доставки.

**Checks:**

- `php -l src/SyncEngine.php`
- `rg -n 'syncInvoices|batchAliasSucceeded|processPaymentsForBooking|flushBatches' src/SyncEngine.php`

**Prohibitions:** Не менять другие файлы. Не добавлять тестовые файлы, БД, сеть, сервисы или секреты.

**Fail condition:** Доставка вызывается до подтверждения invoice ACK; сформированная проекция считается ошибкой доставки; нарушена независимая обработка invoice-полей.

**Dependency:** Требует контракт результата карты 80.140.

**Diff budget:** оценка 15–25 строк в 80.131; расчёт для карты: до 18 добавлений + до 7 удалений = **до 25 строк**, максимум **80**.

**Roadmap:**

- [ ] Сверить текущий invoice ACK gate.
- [ ] Подключить 80.140 после подтверждения счёта.

## Карта 80.142 · 4o · Исправить учёт repair pass

**Goal:** В repair pass считать фактический результат платёжной доставки и финального flush; не трактовать одно лишь формирование проекции как ошибку.

**Allowed files:** только `src/SyncEngine.php`.

**Contract — точные текущие anchors:**

```php
// SyncEngine.php:1725
public function refreshMappedInvoices(int $limit = 50): array

// SyncEngine.php:1750–1768
$repairPayments = false;
...
$repairPayments = (...)
    && ($this->store->getState("payments-cheap:$kintId") ?? '') !== '';

// SyncEngine.php:1770–1779
$invoiceFailures = $this->processInvoicesForBooking($kintId, $dealId);
$failures += $invoiceFailures;
$invoiceAlias = "invoices-$dealId";
$invoiceQueued = isset($this->pendingWrites[$invoiceAlias]);
$unconfirmed = $this->flushBatches();
$failures += $unconfirmed;

if ($invoiceFailures === 0 && $unconfirmed === 0) {
    if ($invoiceQueued && !$this->batchAliasSucceeded('crm.deal.update', $invoiceAlias, $this->b24->lastBatchResults())) {
        throw new \RuntimeException('Invoice update did not receive an acknowledgment');
    }

// SyncEngine.php:1781–1792
if ($repairPayments) {
    $this->store->info("billing-reconcile[booking=$kintId] forcing payment refresh");
}
$paymentFailures = $this->processPaymentsForBooking($kintId, $dealId, $repairPayments);
if ($repairPayments) {
    $failures += $paymentFailures;
}
...
} finally {
    $this->flushBatches();
}
```

Сохранить условие `repairPayments`, лимит mapped deals, ротацию и invoice ACK gate. Использовать различимые результаты 80.140 либо согласованный безопасный результат обработки. Учитывать итог финального `flushBatches()` без потери уже накопленных failures.

**Checks:**

- `php -l src/SyncEngine.php`
- `rg -n 'repairPayments|paymentFailures|flushBatches|batchAliasSucceeded' src/SyncEngine.php`

**Prohibitions:** Не менять другие файлы. Не добавлять тестовые файлы, БД, сеть, сервисы или секреты.

**Fail condition:** Сформированная проекция по-прежнему считается ошибкой либо сбой финального flush остаётся неучтённым.

**Dependency:** Требует контракт результата карты 80.140.

**Diff budget:** оценка 15–28 строк в 80.131; расчёт для карты: до 20 добавлений + до 8 удалений = **до 28 строк**, максимум **80**.

**Roadmap:**

- [ ] Сверить классификацию результата repair-проекции.
- [ ] Учесть ошибки платежной доставки и финального flush.

## Зависимости и нерешённая проверка

80.131 требует, чтобы базовый SHA включал необходимые изменения ACK/snapshot/replay и политику единственного писателя общих сумм. В нём упомянуты функциональные правки 80.83/80.87/80.88. Также для исполнения карт требуется политика из PR #628. Текущий `SyncEngine.php` подтверждает наличие показанных ACK и snapshot якорей, но по разрешённым материалам нельзя подтвердить, что клоны с этими изменениями влиты в общий target SHA или что PR #628 влит. Это предусловия исполнения карт, а не подтверждённые факты.

PASS
