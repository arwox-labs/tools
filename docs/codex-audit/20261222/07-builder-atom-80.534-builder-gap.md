Перенёс `syncBooking`, `acquireBookingLock` и `pushStep` в [BookingSyncFlow.php](/tmp/opencode/gapv/src/BookingSyncFlow.php:79). В публичном методе [SyncEngine.php](/tmp/opencode/gapv/src/SyncEngine.php:905) первым действием остался `assertWritable()`. Сохранил порядок поиска, выход `dryRun` до блокировки, проверки ACK после счетов и платежей и освобождение только собственной блокировки.

Из задания, со ссылкой на §2 решения 80.522: “move ad-hoc single booking sync into existing src/BookingSyncFlow.php.” Оригинал §2 в выгрузке и Beads не найден. Дословная сверка решения остаётся незакрытой.

| Файл | Строки до → после | Добавлено | Удалено |
|---|---:|---:|---:|
| `src/SyncEngine.php` | 1590 → 1484 | 6 | 112 |
| `src/BookingSyncFlow.php` | 227 → 351 | 125 | 1 |

```text
No syntax errors detected in src/SyncEngine.php
No syntax errors detected in src/BookingSyncFlow.php

 1484 src/SyncEngine.php
  351 src/BookingSyncFlow.php
 1835 total

6	112	SyncEngine.before.php => src/SyncEngine.php
```

Лимиты соблюдены. Изменены 2 исходника и сохранён запрошенный [SyncEngine.before.php](/tmp/opencode/gapv/SyncEngine.before.php). Тесты не запускал. `syncBooking` теперь вызывает владельцев операций напрямую, поэтому переопределения делегатов в подклассах `SyncEngine` в этом сценарии обходятся.

FAIL
