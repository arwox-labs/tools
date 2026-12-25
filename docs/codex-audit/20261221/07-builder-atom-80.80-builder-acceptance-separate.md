Атом 80.80 (80.64-B) реализован в [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5785). Агрегаты исключаются до вычисления подписи и постановки акцепта в очередь. Акцепты подтверждают подпись по ключу `acceptance:{id}`, платежи используют `payment-projection:{dealId}`. Тип привязки акцепта — `payment`.

`php -l src/SyncEngine.php` завершился с кодом `0` и вывел `No syntax errors detected in src/SyncEngine.php`.

Строки из `grep`:

```text
5787:                    $fields['UF_CRM_KINT_INVOICED_TOTAL'],
5788:                    $fields['UF_CRM_KINT_PAID_TOTAL'],
5789:                    $fields['UF_CRM_KINT_BALANCE'],
5795:                $stateKey = "acceptance:$paymentId";
5806:                $this->pendingBillingMappings[$alias][$paymentId] = 'payment';
```

Diff относительно состояния до правки — `+6 −1`, всего `7` строк из допустимых `25`, только `src/SyncEngine.php`.

PASS
