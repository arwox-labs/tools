**Атом 80.79 заблокирован на приёмке.** Патч удаляет 3 агрегата перед постановкой `invoices-{dealId}` в очередь. ID, сумма счёта, `STAGE_ID` и прикрепление PDF сохранены. [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5104)

- `php -l src/SyncEngine.php` завершился с кодом `0`. Вывод `No syntax errors detected in src/SyncEngine.php`.
- `grep -n` показал 3 ключа внутри `unset`, перед отправкой полей в очередь, и оставшуюся зависимость в `confirmInvoiceRows()`.

```text
5106:                $fields['UF_CRM_KINT_INVOICED_TOTAL'],
5107:                $fields['UF_CRM_KINT_PAID_TOTAL'],
5108:                $fields['UF_CRM_KINT_BALANCE'],
6290:            || !array_key_exists('UF_CRM_KINT_INVOICED_TOTAL', $fields)
6291:            || (float)$fields['UF_CRM_KINT_INVOICED_TOTAL'] !== (float)$attempt['invoicedTotal']
```

- Diff от состояния до правки — `+5/-0`, только `src/SyncEngine.php`, при лимите 20 строк.

`confirmInvoiceRows()` требует удалённый `UF_CRM_KINT_INVOICED_TOTAL` в отправленной команде. Поэтому даже при успешном ответе Bitrix24 подтверждение строк счёта отклоняется. Исправление этой проверки выходит за пределы порученного diff. [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:6290)

FAIL
