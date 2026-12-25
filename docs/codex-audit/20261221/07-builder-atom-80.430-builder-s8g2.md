Атом 80.430 заблокирован исходной базой. Все 4 реализации уже находятся в `PaymentSync.php`. В `SyncEngine.php` остались только 2 делегата, которые нужно сохранить. Перенос из `PaymentSync.php` требует разрешения на изменение этого файла и пересмотра критерия чистого сокращения `SyncEngine.php`.

**Строка 2 плана 80.207**

```text
| 2 | Счета и PDF → `src/InvoiceSync.php` | **5078–5251** `processInvoicesForBooking`<br>**5309–5327** `invoiceSignatureReady`<br>**5470–5607** `attachInvoicePdf`, `invoicePrintFormReference` | 331 |
```

**Фактические позиции в экспорте**

| Метод | Реализация | Делегат | ReflectionMethod |
|---|---|---|---|
| `processInvoicesForBooking` | `PaymentSync.php:44` | `SyncEngine.php:3850`, `protected` | `tests/test_sync.php:1038` |
| `invoiceSignatureReady` | `PaymentSync.php:222` | — | — |
| `attachInvoicePdf` | `PaymentSync.php:343` | `SyncEngine.php:3970`, `private` | `tests/test_sync.php:997` |
| `invoicePrintFormReference` | `PaymentSync.php:454` | — | — |

Сохранён [SyncEngine.before.php](/tmp/opencode/kint-main-g2/SyncEngine.before.php). `cmp` подтвердил совпадение. Исходники не изменены.

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
$ php -l src/InvoiceSync.php
Could not open input file: src/InvoiceSync.php
$ wc -l src/SyncEngine.php src/InvoiceSync.php
  4599 src/SyncEngine.php
wc: src/InvoiceSync.php: No such file or directory
  4599 total
$ git diff --no-index --numstat SyncEngine.before.php src/SyncEngine.php
```

`numstat` вернул код `0` и пустой вывод. Чистое сокращение составляет 0 строк.

FAIL
