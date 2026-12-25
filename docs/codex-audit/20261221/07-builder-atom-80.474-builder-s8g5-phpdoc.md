Атом 80.474 реализован. В [src/SyncEngine.php](/tmp/opencode/batch2/g5/src/SyncEngine.php:3408) удалена 1 строка. Побайтовое сравнение с исходным содержимым подтвердило, что остальные строки совпадают. Ветка PR #657 локально не подтверждена: `git status` не распознал рабочий каталог как репозиторий.

Ошибка из задания CI 50884353300:

```text
Line 3409 PHPDoc tag @param references unknown parameter: $contacts
```

Удалённая строка:

```php
    /** @param array<array{?int, ?string}> $contacts */
```

Строки 3408–3412 после правки:

```php
    private function contactGuestCard(string $guestId, string $bookingRef = ''): ?array
    {
        return $this->guestCardSync->contactGuestCard($guestId, $bookingRef);
    }

```

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
$ wc -l src/SyncEngine.php src/GuestCardSync.php
  4010 src/SyncEngine.php
   751 src/GuestCardSync.php
  4761 total
```

PASS
