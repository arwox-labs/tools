Атом 80.2 реализован в [FieldMapper.php](/tmp/opencode/kint-b24-lego/src/FieldMapper.php:256). `invoiceFields()` получает 3 итога из `paymentFields()` и добавляет их после полей счёта в прежнем порядке. Явный `0` сохраняется, `null` пропускается. Изменён 1 файл. `src/SyncEngine.php` и `src/SearchText.php` уже присутствовали в рабочем дереве до правки.

Дословный вывод 3 проверок, каждая завершилась с кодом `0`.

```text
No syntax errors detected in src/FieldMapper.php
```

```text
264:            $paymentFields = self::paymentFields($totals);
266:                'UF_CRM_KINT_INVOICED_TOTAL',
267:                'UF_CRM_KINT_PAID_TOTAL',
268:                'UF_CRM_KINT_BALANCE',
289:            'UF_CRM_KINT_INVOICED_TOTAL' => ['Выставлено', 'ИтогоНачислено'],
290:            'UF_CRM_KINT_PAID_TOTAL' => ['Оплачено', 'ИтогоОплачено'],
299:        if (array_key_exists('UF_CRM_KINT_INVOICED_TOTAL', $fields)
300:            && array_key_exists('UF_CRM_KINT_PAID_TOTAL', $fields)) {
301:            $fields['UF_CRM_KINT_BALANCE'] = $fields['UF_CRM_KINT_INVOICED_TOTAL']
302:                - $fields['UF_CRM_KINT_PAID_TOTAL'];
```

```text
 src/FieldMapper.php | 20 +++++++++++++++-----
 1 file changed, 15 insertions(+), 5 deletions(-)
```

PASS
