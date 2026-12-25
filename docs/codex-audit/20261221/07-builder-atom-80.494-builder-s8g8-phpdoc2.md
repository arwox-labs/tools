Атом 80.494 реализован. PHPDoc перенесён дословно из [SyncEngine.php](/tmp/opencode/kint-main-g8b/src/SyncEngine.php:2915) (бывшие строки 2915–2918) в [ContactSync.php](/tmp/opencode/kint-main-g8b/src/ContactSync.php:347) (строки 347–350). Фактический блок занимал 4 строки. Побайтовая сверка подтвердила, что изменилось только его расположение и что пустые строки сохранены.

**ContactSync.php**

```text
346
347    /**
348     * Channel-free admission requires source person proof, a confirmed absence of
349     * channels, and a uniquely verified existing CRM contact.
350     */
351    private function resolveBookingCounterparty(array $booking, array $document, bool &$complete, bool $allowEmptyComplete = false): ?int
352    {
```

**SyncEngine.php**

```text
2913    }
2914
2915    private function contactGuestCard(string $guestId, string $bookingRef = ''): ?array
2916    {
2917        return $this->guestCardSync->contactGuestCard($guestId, $bookingRef);
2918    }
```

**Вывод `php -l` и `wc -l`**

```text
No syntax errors detected in src/SyncEngine.php
No syntax errors detected in src/ContactSync.php
  3517 src/SyncEngine.php
   529 src/ContactSync.php
  4046 total
```

`git status` не распознал рабочий каталог как Git-репозиторий. Принадлежность ветке PR #658 не подтверждена.

PASS
