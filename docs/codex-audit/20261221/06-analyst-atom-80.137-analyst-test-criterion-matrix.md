## Тестовые ожидания

**Агрегаты счетов и PDF:**

```php
// tests/test_sync.php:726
assert_eq('booking refresh attaches all 3 PDFs including invoices before cutoff', array_map(static fn(array $invoice): bool => isset(array_merge([], ...$threeInvoiceB24->batchCommands)['pdf-' . $invoice['Идентификатор']]['params']['fields']['FILES']), $threeInvoiceDetail), [true, true, true]);
```

```php
// tests/test_sync.php:737-744
assert_eq('fifteen invoices are exported one to one', [
    $fifteenFailures, count($fifteenSets), count($fifteenSets[0]['params']['rows'] ?? []), array_column($fifteenSets[0]['params']['rows'] ?? [], 'PRICE'),
    $fifteenCommands['invoices-4215']['params']['fields']['UF_CRM_KINT_INVOICED_TOTAL'] ?? null,
    array_column(array_column(array_values(array_filter($fifteenKint->calls, static fn(array $call): bool => $call['method'] === 'GetPrintForm')), 'params'), 'Объект'),
    array_map(static fn(array $invoice): bool => isset($fifteenCommands['pdf-' . $invoice['Идентификатор']]['params']['fields']['FILES']), $fifteenInvoices),
], [0, 1, 15, array_column($fifteenInvoices, 'СуммаДокумента'), array_sum(array_column($fifteenInvoices, 'СуммаДокумента')),
    array_map(static fn(array $invoice): array => ['ID' => $invoice['Идентификатор']], $fifteenInvoices), array_fill(0, 15, true)]);
```

```php
// tests/test_sync.php:843
assert_eq('pdf failure creates a comment without file and does not fail the tick', [$pdfFailureTickFailures, $pdfFailureFetches, $pdfFailureComment, $pdfFailureStore->getState('invoice-pdf:invoice-pdf-failure:4243')], [0, 1, ['ENTITY_ID' => 4243, 'ENTITY_TYPE' => 'deal', 'COMMENT' => 'Счёт №PDF-FAIL-01 от 05.12.2026 · 321,00 ₽ | выставлено 321,00 ₽ · оплачено 0,00 ₽ · остаток 321,00 ₽'], 'attached']);
```

**Другие проверки агрегатов:**

```php
// tests/test_sync.php:905-906
assert_eq('payment explicit invoiced total zero retained', $zeroPayment['UF_CRM_KINT_INVOICED_TOTAL'] ?? null, 0.0);
assert_eq('payment explicit paid total zero retained', $zeroPayment['UF_CRM_KINT_PAID_TOTAL'] ?? null, 0.0);
```

```php
// tests/test_sync.php:1080
assert_eq('invoiced total is the sum', $aggUpdates[0]['params']['fields']['UF_CRM_KINT_INVOICED_TOTAL'] ?? null, 600.5);
```

```php
// tests/test_sync.php:1098
assert_eq('nine invoices summed', $nineUpdates[0]['params']['fields']['UF_CRM_KINT_INVOICED_TOTAL'] ?? null, 9002.25);
```

```php
// tests/test_sync.php:1112
assert_eq('valid invoices still aggregated', $mixedUpdates[0]['params']['fields']['UF_CRM_KINT_INVOICED_TOTAL'] ?? null, 150.5);
```

```php
// tests/test_sync.php:1161-1162
assert_eq('payment Выставлено mapped', $officialPaymentFields['UF_CRM_KINT_INVOICED_TOTAL'] ?? null, 1000.0);
assert_eq('payment Оплачено mapped', $officialPaymentFields['UF_CRM_KINT_PAID_TOTAL'] ?? null, 250.0);
```

**Проверки приемки платежа:**

```php
// tests/test_sync.php:1733-1735
assert_eq('acceptance maps payment fields',
    array_map(static fn(string $key) => $acceptanceFields["UF_CRM_KINT_" . $key] ?? null, ['PAYMENT_ID', 'PAYMENT_NUMBER', 'PAYMENT_DATE', 'PAID_AMOUNT']), ['ЧО1', '38', '2019-09-30', 1000.0]);
```

```php
// tests/test_sync.php:1758-1764
assert_eq('acceptance payment fields written', [
    $accFields['UF_CRM_KINT_PAYMENT_ID'] ?? null, $accFields['UF_CRM_KINT_PAYMENT_NUMBER'] ?? null,
    $accFields['UF_CRM_KINT_PAYMENT_DATE'] ?? null, $accFields['UF_CRM_KINT_PAID_AMOUNT'] ?? null,
], ['e1cib/data/Документ.ПриемПлатежей?ref=acceptance-1', 'ЧО0000000000038', '2019-09-30', 1000.0]);
assert_eq('acceptance payment mapped for idempotency', $accStore->getMapped('e1cib/data/Документ.ПриемПлатежей?ref=acceptance-1', 'payment'), 3001);
```

```php
// tests/test_sync.php:1765-1766
assert_eq('second identical acceptance tick reports no failure', (new SyncEngine($accKint, $accB24, $accStore))->syncPayments(), 0);
assert_eq('second identical acceptance tick writes nothing', [$accB24->calls, $accB24->batchCommands], [[], []]);
```

## Соответствующее поведение клона

```php
// src/SyncEngine.php:5160-5163
// UF_CRM_KINT_INVOICE_AMOUNT keeps its single-invoice meaning: the amount
// of the primary (earliest) invoice. The multi-invoice sum is written to
// UF_CRM_KINT_INVOICED_TOTAL.
```

```php
// src/SyncEngine.php:5175-5183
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
// src/SyncEngine.php:5540-5545
$this->pendingWrites["pdf-$invoiceId"] = ['method' => 'crm.timeline.comment.add', 'params' => ['fields' => [
    'ENTITY_ID' => $dealId,
    'ENTITY_TYPE' => 'deal',
    'COMMENT' => $comment,
    'FILES' => [[$filename, $pdf]],
]]];
```

```php
// src/SyncEngine.php:5563-5567
$this->pendingWrites["pdf-$invoiceId"] = ['method' => 'crm.timeline.comment.add', 'params' => ['fields' => [
    'ENTITY_ID' => $dealId,
    'ENTITY_TYPE' => 'deal',
    'COMMENT' => $comment,
]]];
```

```php
// src/SyncEngine.php:5715-5724
$fields = FieldMapper::paymentFields($source);
$paymentId = (string)($status['Идентификатор'] ?? $kintBookingId . '_pay');
$stateKey = 'payment-projection:' . $dealId;
$marker = hash('sha256', json_encode([$fields, $snapshotRowsHash], JSON_THROW_ON_ERROR));
if ($force) {
    $this->store->saveState($stateKey, '');
}
if ($fields !== [] && !$this->lazy->unchangedSince($stateKey, $marker, '')) {
    $alias = "payment-$paymentId";
```

```php
// src/SyncEngine.php:5835-5854
$fields = FieldMapper::paymentFields($acceptance);
unset(
    $fields['UF_CRM_KINT_INVOICED_TOTAL'],
    $fields['UF_CRM_KINT_PAID_TOTAL'],
    $fields['UF_CRM_KINT_BALANCE'],
);
if ($fields === []) {
    continue;
}
...
$alias = "acceptance-$paymentId";
$this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
```

## Матрица прогноза

| Проверка | Ожидает тест | Фактическое поведение по клону | Вердикт |
|---|---|---|---|
| `tests/test_sync.php:726` — 3 PDF | У каждого PDF в queued command есть `FILES` | Успешная PDF-ветка добавляет `FILES` в `pendingWrites["pdf-$invoiceId"]`. | GREEN |
| `tests/test_sync.php:737-744` — 15 счетов | Одна запись `invoices-4215` содержит сумму всех счетов, 15 строк и 15 PDF с файлами | Код удаляет `UF_CRM_KINT_INVOICED_TOTAL` из полей команды `invoices-*`. Ожидаемая сумма отсутствует. `FILES` формируются отдельно для PDF-команд. | **RED** по агрегату; PDF и строки при обычном успешном пути соответствуют ожиданию |
| `tests/test_sync.php:843` — ошибка получения PDF | Ошибка PDF не валит тик; comment без `FILES`; состояние `attached` | Ошибочная ветка ставит comment без файла в pending queue. Строка не доказывает, что состояние после flush станет `attached`; зависит от подтверждения команды. | UNKNOWN для полного ожидаемого результата |
| `tests/test_sync.php:905-906` — явные нули в `paymentFields` | Значения `INVOICED_TOTAL` и `PAID_TOTAL` равны `0.0` | Эти проверки вызывают `FieldMapper::paymentFields`, не затронутый показанным клоном `SyncEngine`. | GREEN |
| `tests/test_sync.php:1080` — сумма 3 счетов | Обновление сделки содержит `INVOICED_TOTAL = 600.5` | Сумма удаляется из queued `invoices-*` update. | **RED** |
| `tests/test_sync.php:1098` — сумма 9 счетов | Обновление сделки содержит `9002.25` | Сумма удаляется из queued `invoices-*` update. | **RED** |
| `tests/test_sync.php:1112` — смешанные суммы | В обновлении валидных счетов `INVOICED_TOTAL = 150.5` | Сумма удаляется из queued `invoices-*` update. | **RED** |
| `tests/test_sync.php:1161-1162` — маппинг статуса платежа | `paymentFields` отображает 1000 и 250 | Маппинг проверяется непосредственно; projection alias его не меняет. | GREEN |
| `tests/test_sync.php:1733-1735` — acceptance field mapping | ID, номер, дата и сумма оплаты замаплены | `paymentFields` сохраняет эти поля. | GREEN |
| `tests/test_sync.php:1758-1764` — acceptance update и mapping | В update есть 4 поля платежа и сохранено mapping | Клон удаляет только 3 aggregate-поля, оставляя ID/номер/дату/сумму оплаты; очередь привязана к payment mapping. | GREEN по полям; mapping зависит от подтверждения batch |
| `tests/test_sync.php:1765-1766` — повтор acceptance | Второй идентичный тик ничего не пишет | State/hash сохраняется для acceptance alias после подтверждённой batch-команды; поведение согласуется с тестом. | GREEN при обычном подтверждении |

## Рекомендация

Минимальный совместимый фикс — убрать `unset` на `src/SyncEngine.php:5177-5181` из ветки invoice update. Тогда агрегаты, вычисленные перед этим блоком, попадут в `invoices-$dealId`, как ожидают проверки суммы на строках 740, 1080, 1098 и 1112. Размер изменения — 5 строк. Остальные показанные изменения с acceptance/payment alias сами по себе не противоречат приведённым assertions.

Фикс не применял: задача read-only. Тесты не запускались; прогноз основан на статическом сопоставлении показанных assertions и реализации.

FAIL
