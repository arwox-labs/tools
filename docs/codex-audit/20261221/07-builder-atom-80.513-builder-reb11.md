Атом 80.513 реализован. Перенёс 28 методов в [DealProjection.php](/tmp/opencode/reb11/src/DealProjection.php). [SyncEngine.php](/tmp/opencode/reb11/src/SyncEngine.php) сократился на 546 строк. Изменены 2 исходных файла, исходный движок сохранён в [SyncEngine.before.php](/tmp/opencode/reb11/SyncEngine.before.php).

Сохранены передача `&$deal` в `recoverDeal`, общая ссылка `confirmedWaitingRef` и защита ручных и неполных товарных строк. Вызовы контактов идут через `ContactSync`. `syncDealProductRows` и `cheapSignature` остались приватными делегатами с исходными сигнатурами и используются в рабочем коде, поэтому подавления для неиспользуемых методов не понадобились.

**Строка 11 плана**

> | **11 → `src/DealProjection.php`**, 28 | `confirmedRegistryEnrichment`, `registryDealMatches`, `bookingDealFields`, `reconcileRegistryDeal`, `dealReconcileBlocked`, `dealWriteBlocked`, `clearDealReconcileBlock`, `unresolvedDealCreate`, `recoverDeal`, `confirmDeal`, `createBookingDeal`, `updateBookingDeal`, `writeDealFields`, `mappedDealId`, `bookingState`, `dealFieldState`, `saveDealFields`, `saveDealStage`, `productRowsPending`, `syncDealProductRows`, `cheapSignature`, `createDeal`, `definiteDealRefusal`, `bookingRefQuarantined`, `bookingConflictKey`, `admittedNewDealFields`, `independentDealAdmission`, `syncBookingProductRows` | Первый метод на 2175. Отдельно взять 3174, 3281 и 3860. Сохранить `recoverDeal(..., ?array &$deal = null, ...)`, защиту ручных и неполных товарных строк, приватные делегаты `syncDealProductRows` и `cheapSignature`. На 3860 переносится только `syncBookingProductRows`, соседние входы счетов и статуса остаются. |

**ReflectionMethod**

```text
tests/test_sync.php:717:(new ReflectionMethod(SyncEngine::class, 'syncDealProductRows'))->invoke(new SyncEngine($productUpdateKint, $productBatch, $productStore), 4244, $invoiceProductRows);
tests/test_sync.php:3747:    $confirmedSource = new ReflectionMethod(SyncEngine::class, 'cheapSignature');
```

**Эталон и проверки**

`DealProjection.php` побайтово совпадает с `pack3/g11`. Привязки в движке адаптированы к уже выделенным `ContactSync`, `BatchReconciliation` и `BulkDealReplay`. SHA базы взят из отчёта интегратора 80.512.

```text
$ git diff --no-index --numstat /tmp/opencode/pack3/g11/SyncEngine.before.php /tmp/opencode/pack3/g11/src/SyncEngine.php
112	650	/tmp/opencode/pack3/g11/{SyncEngine.before.php => src/SyncEngine.php}

$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
$ php -l src/DealProjection.php
No syntax errors detected in src/DealProjection.php
$ wc -l src/SyncEngine.php src/DealProjection.php
  2234 src/SyncEngine.php
   663 src/DealProjection.php
  2897 total
$ git diff --no-index --numstat SyncEngine.before.php src/SyncEngine.php
106	652	SyncEngine.before.php => src/SyncEngine.php
```

PASS
