## Atom 80.94 — разбор конфликта

**Цитата теста, `tests/test_sync.php:730–750`:**

```php
730	], [1, 3, ['Счёт INV-1 от 2026-12-01', 'Счёт INV-2 от 2026-12-02', 'Счёт INV-3 от 2026-12-03']]);
731	$fifteenInvoices = array_map(static fn(int $i): array => ['Идентификатор' => 'invoice-fifteen-' . $i, 'НомерСчёта' => 'INV-15-' . $i, 'Дата' => sprintf('2026-12-%02d', $i), 'СуммаДокумента' => $i * 10.0], range(1, 15));
732	$fifteenKint = new InvoiceListKintClient($BOOKING, $fifteenInvoices, $PAYMENT);
733	$fifteenB24 = new BatchB24Client(); $fifteenB24->responses['crm.deal.productrows.get'] = [];
734	$fifteenStore = storeWithDeal(':memory:', 'kint-booking-001', 4215);
735	$fifteenFailures = (new SyncEngine($fifteenKint, $fifteenB24, $fifteenStore))->syncInvoices();
736	$fifteenSets = array_values(array_filter($productMethods($fifteenB24), static fn(array $call): bool => $call['method'] === 'crm.deal.productrows.set'));
737	$fifteenCommands = array_merge([], ...$fifteenB24->batchCommands);
738	assert_eq('fifteen invoices are exported one to one', [
739	    $fifteenFailures, count($fifteenSets), count($fifteenSets[0]['params']['rows'] ?? []), array_column($fifteenSets[0]['params']['rows'] ?? [], 'PRICE'),
740	    $fifteenCommands['invoices-4215']['params']['fields']['UF_CRM_KINT_INVOICED_TOTAL'] ?? null,
741	    array_column(array_column(array_values(array_filter($fifteenKint->calls, static fn(array $call): bool => $call['method'] === 'GetPrintForm')), 'params'), 'Объект'),
742	    array_map(static fn(array $invoice): bool => isset($fifteenCommands['pdf-' . $invoice['Идентификатор']]['params']['fields']['FILES']), $fifteenInvoices),
743	], [0, 1, 15, array_column($fifteenInvoices, 'СуммаДокумента'), array_sum(array_column($fifteenInvoices, 'СуммаДокумента')),
744	    array_map(static fn(array $invoice): array => ['ID' => $invoice['Идентификатор']], $fifteenInvoices), array_fill(0, 15, true)]);
745	$mapOnlyKint = new InvoiceListKintClient($BOOKING, $threeInvoiceDetail, $PAYMENT);
746	$mapOnlyKint->bookingListEnabled = false;
747	$mapOnlyStore = tempStore($mapOnlyPath, ['booking-absent-from-list' => 236]);
748	$mapOnlyB24 = new BatchB24Client();
749	$manualPortalRows = [...$expectedRows, ['PRODUCT_NAME' => 'Ручная услуга', 'PRICE' => '500.00', 'QUANTITY' => '1']];
750	$mapOnlyB24->responses['crm.deal.productrows.get'] = $manualPortalRows;
```

**Точная проверка:** строка 740 читает `UF_CRM_KINT_INVOICED_TOTAL` именно из batch-команды `invoices-4215`; строка 743 ожидает сумму 1200.

**Цитаты кода writer’ов:**

```php
// src/SyncEngine.php:5104–5113
$invoicedTotal = FieldMapper::invoicedTotalFromRows($valid);
$total = $invoicedTotal ?? 0.0;
$fields = FieldMapper::invoiceFields($valid[0], $total);
$paid = $this->paidTotalForBooking($kintBookingId, $fields);
if ($paid !== null) {
    $fields = FieldMapper::invoiceFields($valid[0], $total, $paid);
}
```

```php
// src/SyncEngine.php:5127–5134
if ($changed) {
    $alias = "invoices-{$dealId}";
    unset(
        $fields['UF_CRM_KINT_INVOICED_TOTAL'],
        $fields['UF_CRM_KINT_PAID_TOTAL'],
        $fields['UF_CRM_KINT_BALANCE'],
    );
    $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
```

```php
// src/SyncEngine.php:5644–5667
private function queuePaymentProjection(string $kintBookingId, int $dealId, array $status, bool $force = false): array
{
    ...
    $invoiceAlias = 'invoices-' . $dealId;
    if (isset($this->pendingWrites[$invoiceAlias]) || isset($this->pendingInvoiceAttempts[$invoiceAlias])) {
        unset($source['Выставлено'], $source['ИтогоНачислено']);
    } elseif (is_array($snapshot) ... && array_key_exists('invoicedTotal', $snapshot)) {
        ...
        $source['Выставлено'] = (float)$snapshot['invoicedTotal'];
    }
    $fields = FieldMapper::paymentFields($source);
```

```php
// src/SyncEngine.php:5673–5678
if ($fields !== [] && !$this->lazy->unchangedSince($stateKey, $marker, '')) {
    $alias = "payment-$paymentId";
    $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
    $this->pendingBillingMappings[$alias][$paymentId] = 'payment';
    $this->pendingBatchStates[$alias][$stateKey] = $marker;
}
```

```php
// src/SyncEngine.php:6298–6323
private function confirmInvoiceRows(array $attempt, string $alias, array $sentCommand, array $attemptResults): bool
{
    ...
    || !array_key_exists('UF_CRM_KINT_INVOICED_TOTAL', $fields)
    || (float)$fields['UF_CRM_KINT_INVOICED_TOTAL'] !== (float)$attempt['invoicedTotal']
    || ($attemptResults[$alias] ?? null) !== true
    ...
}
```

`FieldMapper::paymentFields()` maps `Выставлено` / `ИтогоНачислено` to `UF_CRM_KINT_INVOICED_TOTAL` (`src/FieldMapper.php:278–285`).

### Verdict

**Да, assertion на строке 740 несовместим с поведением 80.79:** invoice path удаляет агрегат до enqueue, а `queuePaymentProjection()` при ожидающей invoice-команде очищает входные поля «Выставлено»/«ИтогоНачислено» и, когда ставит обновление, использует отдельный alias `payment-$paymentId`. Значит, проверяемое поле у `invoices-4215` отсутствует и выражение `?? null` даёт `null`, вместо ожидаемых 1200. Тест не запускался согласно read-only контракту; это вывод из кода.

### Минимальная совместимая развилка

Можно сохранить тест и границу единственного writer’а, если владелец/архитектор подтвердит, что payment projection вправе добавить своё поле в pending-команду `invoices-{dealId}`:

- В `processInvoicesForBooking` (`src/SyncEngine.php:5127–5164`) перед сохранением invoice attempt передавать рассчитанный `invoicedTotal` payment-owned helper’у.
- Helper в payment projection area добавляет только `UF_CRM_KINT_INVOICED_TOTAL` в `pendingWrites[$invoiceAlias]`; invoice path сам агрегат не пишет.
- Тогда строка 740 получает значение, а `confirmInvoiceRows()` продолжает проверять агрегат в отправленной invoice-команде. Оценка изменения: до 30 строк, лимит 80 соблюдается.

**Требуемое решение архитектора:** подтвердить или отклонить передачу payment-owned агрегата в alias `invoices-*`. Если подтверждено, это минимальная code-compatible развязка. Если запрещено, требования несовместимы при неизменном тесте: тест требует агрегат в invoice payload, тогда как текущая граница writer’а его оттуда исключает. Файл теста менять нельзя: `bin/check.sh:64–65` запрещает изменения `tests/`.

PASS
