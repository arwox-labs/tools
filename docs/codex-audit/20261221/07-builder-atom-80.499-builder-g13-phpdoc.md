Atom 80.499 changed only line 26 of [BookingSyncFlow.php](/tmp/opencode/pack3/g13/src/BookingSyncFlow.php:26).

CI run `50889714897` reported 2 PHPStan errors at line 151: `Argument for parameter $ has already been passed.`

Original line 26

```php
     * @param \Closure(array, string, ?array, bool $creatingDeal): array $withKintStatusStage
```

Lines 24–28

```php
     * @param \Closure(array, bool): array $bookingDealFields
     * @param \Closure(array, array): array $partyTypeFields
     * @param \Closure(array, string, ?array, bool): array $withKintStatusStage
     * @param \Closure(): DealFieldState $dealFieldState
     * @param \Closure(string, bool, array, ?array, array &$fields): ?int $createBookingDeal
```

Lines 149–152

```php
        }
        $this->statusProjection->resetFailure();
        $fields = ($this->withKintStatusStage)($fields, $kintId, $statusForStage, creatingDeal: $dealId === null);
        $desiredStage = $fields['STAGE_ID'] ?? null;
```

```text
$ php -l src/BookingSyncFlow.php
No syntax errors detected in src/BookingSyncFlow.php
$ wc -l src/BookingSyncFlow.php
227 src/BookingSyncFlow.php
```

PASS
