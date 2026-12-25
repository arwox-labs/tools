Атом 80.483 реализован. В [ContactSync.php](/tmp/opencode/kint-main-g8b/src/ContactSync.php:19) добавлены 2 комментария PHPStan. Сравнение SHA-256 подтвердило, что изменения ограничены этими комментариями и `SyncEngine.php` остался неизменным.

Ошибки CI 50887557623 из задания (`property.onlyWritten`):

```text
Property KintB24\ContactSync::$confirmedWaitingRef is never read, only written.
Property KintB24\ContactSync::$provedContactCompanies is never read, only written.
```

Строки 17–23 после правки:

```php
        private readonly GuestIdentityProof $guestIdentityProof,
        private array &$waitingSources,
        private ?string &$confirmedWaitingRef, // @phpstan-ignore property.onlyWritten (Shared reference is read by SyncEngine.)
        private array &$provedContactCompanies, // @phpstan-ignore property.onlyWritten (Shared reference is read by SyncEngine.)
        private readonly \Closure $registryDealMatches,
        private readonly \Closure $admittedNewDealFields,
    ) {
```

`php -l src/ContactSync.php`

```text
No syntax errors detected in src/ContactSync.php
```

`wc -l src/ContactSync.php src/SyncEngine.php`

```text
   525 src/ContactSync.php
  3521 src/SyncEngine.php
  4046 total
```

PASS
