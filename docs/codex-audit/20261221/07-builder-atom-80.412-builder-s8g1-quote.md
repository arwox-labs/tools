Атом 80.412 реализован в [src/SyncEngine.php](/tmp/opencode/kint-main-395/src/SyncEngine.php:4626). Сравнение файла до и после правки подтвердило, что изменились только 2 строки с аннотациями. Сигнатуры, видимость и тела методов сохранены. SHA `7ebbc0d8` локально подтвердить не удалось, поскольку Git не распознал рабочий каталог как репозиторий.

Ошибка PHPStan из задания:

```text
PHPDoc tag @SuppressWarnings has invalid value ((PHPMD.UnusedPrivateMethod)): Unexpected token ".UnusedPrivateMethod)"
```

`timelineCommentExists`

```php
    /**
     * Existing tests call this delegate via reflection.
     *
     * @SuppressWarnings("PHPMD.UnusedPrivateMethod")
     */
```

`attachInvoicePdf`

```php
    /**
     * Existing tests call this delegate via reflection.
     *
     * @SuppressWarnings("PHPMD.UnusedPrivateMethod")
     */
```

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
```

PASS
