Атом 80.468 реализован. Все 28 тел перенесены в [DealProjection.php](/tmp/opencode/batch2/g11/src/DealProjection.php). [SyncEngine.php](/tmp/opencode/batch2/g11/src/SyncEngine.php) создаёт 1 экземпляр `DealProjection`. Сохранены `recoverDeal(..., &$deal)` и защита ручных товарных строк. Исходник сохранён в [SyncEngine.before.php](/tmp/opencode/batch2/g11/SyncEngine.before.php) до правок.

**Строка 11 решения 80.462**

> 11 | `src/DealProjection.php` | 28 | Первый метод — `confirmedRegistryEnrichment` 2175. Отдельные якоря — `admittedNewDealFields` 3174, `independentDealAdmission` 3281, `syncBookingProductRows` 3860. Последний расположен **между** делегатами `processInvoicesForBooking` 3850 и `withInvoiceStage` 3887. Сохранить `recoverDeal(..., &$deal)`, защиту ручных товарных строк и входы для reflection.

Все координаты совпали с исходником. Дополнительные начала блоков в нём — `updateBookingDeal` 2489, `writeDealFields` 2531, `dealFieldState` 2557, `cheapSignature` 2622, `createDeal` 2656, `bookingRefQuarantined` 2824. [Решение 80.462](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.462-designer-g2-ruling.md:32)

Сохранены приватные делегаты `syncDealProductRows` для вызова через `ReflectionMethod` на [строке 717](/tmp/opencode/batch2/g11/tests/test_sync.php:717) и `cheapSignature` для вызова на [строке 3747](/tmp/opencode/batch2/g11/tests/test_sync.php:3747). Ещё 3 делегата — `mappedDealId`, `unresolvedDealCreate` и `bookingRefQuarantined` — удерживают diff движка в пределах 800 строк.

**Проверки**

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
$ php -l src/DealProjection.php
No syntax errors detected in src/DealProjection.php
$ wc -l src/SyncEngine.php src/DealProjection.php
  4066 src/SyncEngine.php
   655 src/DealProjection.php
  4721 total
$ git diff --no-index --numstat SyncEngine.before.php src/SyncEngine.php
125	658	SyncEngine.before.php => src/SyncEngine.php
```

Движок сократился на 533 строки, diff составляет 783 строки. Изменены 2 файла в `src/`. Тесты и CI не запускались, вызовов КИНТ и Git-мутаций не было.

PASS
