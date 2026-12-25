Атом 80.408 реализован. По данным задания, CI 50874489753 выдал 2 замечания PHPMD:

```text
src/SyncEngine.php:4623  UnusedPrivateMethod  SyncEngine::timelineCommentExists
src/SyncEngine.php:4678  UnusedPrivateMethod  SyncEngine::attachInvoicePdf
```

В [SyncEngine.php](/tmp/opencode/kint-main-395/src/SyncEngine.php:4623) добавлены только 2 PHPDoc-блока. Побайтовая сверка подтвердила сохранение сигнатур, видимости и тел методов. Существующие исключения PHPStan `method.unused` сохранены для вызовов через reflection.

```php
    /**
     * Existing tests call this delegate via reflection.
     *
     * @SuppressWarnings(PHPMD.UnusedPrivateMethod)
     */
    private function timelineCommentExists(int $dealId, string $comment): bool // @phpstan-ignore method.unused (Existing tests call this method via reflection.)

    /**
     * Existing tests call this delegate via reflection.
     *
     * @SuppressWarnings(PHPMD.UnusedPrivateMethod)
     */
    private function attachInvoicePdf(array $invoice, int $dealId, float $invoicedTotal, float $paidTotal): bool // @phpstan-ignore method.unused (Existing tests call this method via reflection.)
```

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
$ wc -l src/SyncEngine.php src/PaymentSync.php
  5308 src/SyncEngine.php
   799 src/PaymentSync.php
  6107 total
```

`PaymentSync.php` побайтово совпадает с исходным файлом и укладывается в лимит 800 строк. Git HEAD в этой рабочей копии недоступен для проверки.

PASS
