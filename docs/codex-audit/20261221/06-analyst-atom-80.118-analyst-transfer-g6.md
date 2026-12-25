# Atom 80.118 — аналитическая карточка переноса

## Проверенные факты

`src/SyncEngine.php` сейчас содержит **6394 строки** (`wc -l`).

Границы текущих методов:

- `hasCurrentContactProof()` — строка **2645**; `hasProvedPersonCard()` — **2739**; `writeDealFields()` — **2745**.
- `mappedDealId()` — **2755**; `bookingState()` — **2761**; `statusRetryDue()` — **2771**; `recordStatusRetry()` — **2777**.
- `dealFieldState()` — **2790**; `saveDealFields()` — **2795**; `saveDealStage()` — **2800**.
- `productRowsPending()` — **2807**; `syncDealProductRows()` — **2813**; `cheapSignature()` — **2855**; `queueContactCompanyUpdate()` — **2871**.
- `enumItemId()` — **2896**; `rememberDealEnum()` — **2920**; `bookingStatusXmlId()` — **2953**; `statusEnumId()` — **2979**.
- `createDeal()` — **2979**; `definiteDealRefusal()` — **3072**.

Диапазон группы от начала `hasCurrentContactProof()` до конца `definiteDealRefusal()` включительно: **2645–3082**, то есть **438 строк**. Исторический диапазон в задании — 2582–3026, тоже 445 строк; он уже устарел.

### Внешние зависимости группы

Для `hasCurrentContactProof()` и связанных проверок: свойства `$b24`, `$provedDealFields`, `$dealProjectionSources`, `$personProofs`; методы `hasProvedPersonCard()`, `personCardRefusal()`, `recordContactOutcome()`, `registryDealMatches()`; статические `FieldMapper::scalar()`, `BookingContactAdmission::matchesContactId()`, `dealContactId()`, `dealGuestIds()`; `ReadTelemetry::record()`.

Для записи и состояния сделки: `$store`, `$lazy`, `$bookingStatusCache`, `$guestDeferNow`, `$guestDeferPeriod`; методы `recordDataChange()`, `readWithTelemetry()`, `confirmDeal()`, `recoverDeal()`, `unresolvedDealCreate()`, `bookingRefQuarantined()`, `registryDealMatches()`, `createdB24Id()`; `ProductRowReader`, `ProductRowWriter`, `DealFieldState`, `CompanyService::counterpartyReference()`, `FieldMapper::dealFieldsFromDocument()`, `FieldMapper::SOURCED_FIELD`, `RequestBudget::STOP_REASON`; также `$provedContactCompanies`, `$pendingWrites`, `$pendingContactCompanyState`, `$enumIds`, `$config`.

Следовательно, передачи только `B24Client` по образцу `ProductRowReader`/`ProductRowWriter` недостаточно. Публичный делегат из `SyncEngine` может сохранить текущие вызовы методов, но сам по себе не предоставляет новому классу перечисленные private-свойства и private-методы. По доступным данным нет проверенного способа передать весь этот набор без дополнительного интерфейса либо переработки границ. Это **неразрешённая зависимость**, отмеченная как блокер, а не выбранное архитектурное решение.

## Карточка builder atom

```text
# Atom: transfer DealProjection group hasCurrentContactProof..definiteDealRefusal

Verb: Extract

Allowed files:
- src/SyncEngine.php
- src/DealProjection.php (new or existing destination; confirm path/name before implementation)

Contract:
- Move the measured group currently spanning SyncEngine.php:2645-3082.
- Preserve behavior, exception types/messages, call ordering, state writes, telemetry, and existing SyncEngine call sites.
- Supply each external dependency through an explicit constructor collaborator or a public SyncEngine method; do not rely on private cross-class access.
- Follow the ProductRowReader/ProductRowWriter constructor pattern for transport collaborators.
- Block implementation until the unresolved private state/helper dependencies listed in the analyst report have an explicit supported handoff.

Budget:
- SyncEngine.php: 438 deleted + 0 added = 438 changed lines.
- DealProjection.php: 0 deleted + 438 added = 438 changed lines.
- Both per-file totals are <=800. Counts use the measured inclusive range and assume a direct 1:1 move; additional adapter code must be added to the measured budget before implementation.

Checks:
1. php -l src/SyncEngine.php and php -l src/DealProjection.php.
2. Update and inspect all callers; preserve existing call behavior.
3. Confirm no duplicate moved method definitions remain.

Prohibitions:
- No behavior changes, unrelated edits, tests beyond the listed syntax checks, services, network, secrets, GitHub actions, commits, or merges.
- No dynamic invocation of moved methods via Closure::bind, reflection, or call_user_func.

Fail condition:
- Stop if any dependency lacks an explicit supported handoff, any measured file budget exceeds 800 changed lines, or duplicate methods/callers remain.

## Roadmap
- [ ] Resolve and record an explicit handoff for every external private helper/property used by the group.
- [ ] Measure the final per-file added+deleted budget after the handoff is defined.
- [ ] Implement the move and run the 3 listed checks.
```

**Вердикт:** гипотеза о переносе в пределах лимита строк подтверждена для прямого перемещения 438 строк. Готовность к сборке не подтверждена: остаются неразрешённые зависимости от private-состояния и методов `SyncEngine`.

FAIL
