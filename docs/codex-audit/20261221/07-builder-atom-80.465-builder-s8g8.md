Перенёс 8 методов группы 8 в [ContactSync.php](/tmp/opencode/batch2/g8/src/ContactSync.php:43). [SyncEngine](/tmp/opencode/batch2/g8/src/SyncEngine.php:125) создаёт 1 экземпляр `ContactSync` и передаёт ему существующие зависимости и операции над текущим состоянием. Исходник сохранён в [SyncEngine.before.php](/tmp/opencode/batch2/g8/SyncEngine.before.php).

Строка 8 решения 80.462:

> | 8 | `src/ContactSync.php` | 8 | Начала блоков — 2415, 3001, 3206, 3322. Между ними `admittedNewDealFields` 3174 и `independentDealAdmission` 3281 принадлежат группе 11. У `resolveBookingCounterparty` сохранить `bool &$complete` и `$allowEmptyComplete = false`. |

Свежие якоря по исходнику — `bookingHasCommunication` 2415, `resolveBookingContacts` 3001, `proveDeferredMainGuest` 3145, `resolveNewDealContacts` 3165, `independentCounterpartyAdmission` 3206, `relatedPersonCommunication` 3241, `provedCounterpartyClient` 3260, `resolveBookingCounterparty` 3322. Сигнатура последнего сохранена. Оба метода группы 11 остались в движке.

Поиск всех 8 имён в `tests/` дал 0 совпадений (`rg`, код 1). Делегаты для `ReflectionMethod` не потребовались.

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
$ php -l src/ContactSync.php
No syntax errors detected in src/ContactSync.php
$ wc -l src/SyncEngine.php src/ContactSync.php
  4134 src/SyncEngine.php
   545 src/ContactSync.php
  4679 total
$ git diff --no-index --numstat SyncEngine.before.php src/SyncEngine.php
47	512	SyncEngine.before.php => src/SyncEngine.php
```

Движок сократился на 465 строк. Сравнение контрольных сумм `src/` подтвердило 2 затронутых файла. Проверка ограничена статическими проверками по заданию.

PASS
