Атом 80.469 реализован. Перенесены 18 методов в `src/BookingRegistryWindow.php`. `SyncEngine` создаёт 1 экземпляр и сохраняет исходные сигнатуры и видимость 3 фасадов. После нормализации доступа к зависимостям сигнатуры и тела всех 18 методов совпадают с исходными.

> | 12 | `src/BookingRegistryWindow.php` | 18 | Начала блоков — `waitingBookingDeferred` 673, `maxBookingDate` 1776, `bookingDocumentFields` 2761. Сохранить `refreshRegistryBookings(..., &$seen)`, границы окна, порядок повторов и видимость входов `fetchBookings`, `fetchBookingByRef`, `bookingDocumentFields`. |

Свежие якоря в `SyncEngine.before.php` совпали с решением. Поиск `ReflectionMethod` и `getMethod` в `tests/` дал 0 совпадений по именам переносимых методов.

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
$ php -l src/BookingRegistryWindow.php
No syntax errors detected in src/BookingRegistryWindow.php
$ wc -l src/SyncEngine.php src/BookingRegistryWindow.php
  4052 src/SyncEngine.php
   665 src/BookingRegistryWindow.php
  4717 total
$ git diff --no-index --numstat SyncEngine.before.php src/SyncEngine.php
78	625	SyncEngine.before.php => src/SyncEngine.php
```

Движок сократился на 547 строк. Сравнение `src/` подтвердило изменения только в 2 разрешённых файлах. Исходная копия сохранена в `SyncEngine.before.php`. Тесты и вызовы KINT не выполнялись.

PASS
