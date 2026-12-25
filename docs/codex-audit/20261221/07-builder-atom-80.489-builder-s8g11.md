Перенёс 28 методов группы 11 в [DealProjection.php](/tmp/opencode/pack3/g11/src/DealProjection.php:8). Каждый `SyncEngine` создаёт 1 экземпляр `DealProjection` и передаёт ему общие зависимости и ссылки на состояние. Сверка подтвердила совпадение всех 28 тел и сигнатур после перепривязки зависимостей. Сохранены 9 защищённых методов движка и параметр `?array &$deal = null` у `recoverDeal`.

**Строка 11 решения дизайнера**

> | 11 | `src/DealProjection.php` | 28 | Первый метод — `confirmedRegistryEnrichment` 2175. Отдельные якоря — `admittedNewDealFields` 3174, `independentDealAdmission` 3281, `syncBookingProductRows` 3860. Последний расположен **между** делегатами `processInvoicesForBooking` 3850 и `withInvoiceStage` 3887. Сохранить `recoverDeal(..., &$deal)`, защиту ручных товарных строк и входы для reflection. |

В свежем экспорте якоря переноса находятся на строках `2197`, `3081`, `3188` и `3466`. Соседние `processInvoicesForBooking` и `withInvoiceStage` находятся на `3456` и `3493`. [SyncEngine.before.php](/tmp/opencode/pack3/g11/SyncEngine.before.php:2197)

Поиск по `tests/` нашёл 2 обращения через `ReflectionMethod`. Для обоих сохранены приватные делегаты с исходными сигнатурами. `mappedDealId` и `bookingRefQuarantined` также оставлены тонкими делегатами, чтобы сократить diff в местах вызова.

- `new ReflectionMethod(SyncEngine::class, 'syncDealProductRows')` — [tests/test_sync.php](/tmp/opencode/pack3/g11/tests/test_sync.php:717)
- `$confirmedSource = new ReflectionMethod(SyncEngine::class, 'cheapSignature');` — [tests/test_sync.php](/tmp/opencode/pack3/g11/tests/test_sync.php:3747)

**Проверки**

```text
No syntax errors detected in src/SyncEngine.php
No syntax errors detected in src/DealProjection.php
  3472 src/SyncEngine.php
   663 src/DealProjection.php
  4135 total
112	650	SyncEngine.before.php => src/SyncEngine.php
```

Движок сократился на 538 строк. Diff движка составляет 762 строки при лимите 800, файл назначения — 663 строки при лимите 800. После сохранения `SyncEngine.before.php` изменены только 2 разрешённых исходных файла. Тесты, CI и вызовы KINT не запускались. Git использован только для чтения и сравнения.

PASS
