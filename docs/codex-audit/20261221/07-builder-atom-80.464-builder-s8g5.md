Перенёс все 32 метода группы 5 в [GuestCardSync.php](/tmp/opencode/batch2/g5/src/GuestCardSync.php:8). [SyncEngine.php](/tmp/opencode/batch2/g5/src/SyncEngine.php:89) создаёт 1 экземпляр модуля. Сохранил защищённый вход `processGuestCardsForBooking` и 9 тонких внутренних делегатов, чтобы уложиться в лимит diff. Изменены только 2 файла в `src/`. Исходник сохранён в [SyncEngine.before.php](/tmp/opencode/batch2/g5/SyncEngine.before.php).

Строка 5 решения 80.462, сверенная с исходником.

> | 5 | `src/GuestCardSync.php` | 32 | Начала 4 блоков — `firstMappedGuestContact` 2875, `selectDealContact` 3502, `loadCounterpartyContacts` 3764, `processGuestCardsForBooking` 4047. Между блоками оставить `partyTypeFields` 3754 группе 7. В `startGuestContactPhase` 2924 сохранить порядок сброса кэшей и вызов `GuestIdentityProof::clearPersonProofs()`. Перемерить diff движка. |

Поиск по `tests/` дал 0 вызовов через `ReflectionMethod` для методов группы 5. Найденные совпадения относятся к переменной `$documentGuests`. Порядок сброса сохранён. Запусков тестов, обращений к KINT и изменений Git было 0.

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
$ php -l src/GuestCardSync.php
No syntax errors detected in src/GuestCardSync.php
$ wc -l SyncEngine.before.php src/SyncEngine.php src/GuestCardSync.php
  4599 SyncEngine.before.php
  4011 src/SyncEngine.php
   751 src/GuestCardSync.php
  9361 total
$ git diff --no-index --numstat SyncEngine.before.php src/SyncEngine.php
101	689	SyncEngine.before.php => src/SyncEngine.php
```

Движок сократился на 588 строк. Diff движка составляет 790 строк из допустимых 800.

PASS
