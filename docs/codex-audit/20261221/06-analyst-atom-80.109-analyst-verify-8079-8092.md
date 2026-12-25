**Проверка атома 80.109**

**Цитата — `src/SyncEngine.php:5178–5185`:**

```php
if ($changed) {
    $alias = "invoices-{$dealId}";
    unset(
        $fields['UF_CRM_KINT_INVOICED_TOTAL'],
        $fields['UF_CRM_KINT_PAID_TOTAL'],
        $fields['UF_CRM_KINT_BALANCE'],
    );
    $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
```

**Цитата — `src/SyncEngine.php:6362–6372`, проверки `confirmInvoiceRows()`:**

```php
$fields = $sentCommand['params']['fields'] ?? [];
$row = $attempt['rows'][0] ?? null;
if (!is_array($fields)
    || !is_array($row)
    || !array_key_exists('invoiceId', $row)
    || (string)($fields['UF_CRM_KINT_INVOICE_ID'] ?? '') !== (string)$row['invoiceId']
    || !array_key_exists('UF_CRM_KINT_INVOICE_AMOUNT', $fields)
    || (float)$fields['UF_CRM_KINT_INVOICE_AMOUNT'] !== (float)$attempt['primaryAmount']
    || ($attemptResults[$alias] ?? null) !== true
) {
    return false;
}
```

Проверки `UF_CRM_KINT_INVOICED_TOTAL` здесь нет. Это согласуется с удалением агрегатов из invoice payload: подтверждение проверяет ID и сумму основного счёта, а также строгий успешный ответ.

`php -l src/SyncEngine.php` — `No syntax errors detected in src/SyncEngine.php`.

**Вердикт по согласованности кода: PASS.**  
**Вердикт по конфликту теста: FAIL.** В артефакте 80.94 зафиксировано, что `tests/test_sync.php:740` по-прежнему ожидает `UF_CRM_KINT_INVOICED_TOTAL` в команде `invoices-4215`; после удаления поля payload это ожидание конфликтует с кодом. Сам тест не запускался по условиям задания. Зависимость от строки 740 остаётся открытой.
