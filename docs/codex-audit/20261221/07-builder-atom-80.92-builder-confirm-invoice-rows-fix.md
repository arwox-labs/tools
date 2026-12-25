КИНТ не затронут. Атом 80.92 реализован в [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:6298).

Из `confirmInvoiceRows()` удалены 2 условия для `UF_CRM_KINT_INVOICED_TOTAL`. Сохранены проверки `INVOICE_ID`, `INVOICE_AMOUNT`, равенства `sentCommand` и строгого `true` в `attemptResults`, а также все поля снимка `saveState`, включая `invoicedTotal`.

`php -l src/SyncEngine.php` завершился с кодом `0`:

```text
No syntax errors detected in src/SyncEngine.php
```

`grep -n "UF_CRM_KINT_INVOICED_TOTAL" src/SyncEngine.php` вернул 3 строки вне `confirmInvoiceRows()`:

```text
5109:        // UF_CRM_KINT_INVOICED_TOTAL.
5130:                $fields['UF_CRM_KINT_INVOICED_TOTAL'],
5787:                    $fields['UF_CRM_KINT_INVOICED_TOTAL'],
```

Diff относительно состояния до правки: 1 файл, 0 добавлений, 2 удаления.

PASS
