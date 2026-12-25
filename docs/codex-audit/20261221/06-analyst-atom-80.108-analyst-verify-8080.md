Проверка 80.80 по [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5836) и артефакту [07-builder-atom-80.80-builder-acceptance-separate.md](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.80-builder-acceptance-separate.md).

Исходник подтверждает, что агрегаты удаляются до вычисления хэша и постановки записи в очередь:

```php
5836 $fields = FieldMapper::paymentFields($acceptance);
5837 unset(
5838     $fields['UF_CRM_KINT_INVOICED_TOTAL'],
5839     $fields['UF_CRM_KINT_PAID_TOTAL'],
5840     $fields['UF_CRM_KINT_BALANCE'],
5841 );
5846 $stateKey = "acceptance:$paymentId";
5847 $hash = hash('sha256', json_encode($fields, JSON_THROW_ON_ERROR));
5855 $alias = "acceptance-$paymentId";
5856 $this->pendingWrites[$alias] = ['method' => 'crm.deal.update', 'params' => ['id' => $dealId, 'fields' => $fields]];
5857 $this->pendingBillingMappings[$alias][$paymentId] = 'payment';
```

`php -l /tmp/opencode/kint-b24-lego/src/SyncEngine.php` завершился с кодом `0`: `No syntax errors detected`.

PASS
