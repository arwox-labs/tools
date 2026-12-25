## Что сделано

Измерил текущий файл и границы группы:

- `src/SyncEngine.php`: **6394 строк** (`wc -l`).
- Первый метод группы — `maxBookingDate`, строки **1890–1917**.
- `processBooking` — строки **2132–2286**; следующий метод начинается на строке **2289**.
- Весь переносимый блок `maxBookingDate..processBooking`: **397 строк**, включительно.
- В блок также входят `fetchBookings`, `bookingNumber`, `fetchBookingByRef`, `exclusiveEnd`, `syncFromDate`, `fetchBookingByNumberWide`, `widePeriodChunks`.

## Карточка builder atom

```text
Verb: Extract
Allowed files: src/SyncEngine.php; src/BookingSyncFlow.php (new)
Contract:
- Move the complete current block SyncEngine.php:1890-2286, including maxBookingDate..processBooking and intervening helpers, to BookingSyncFlow.php.
- Preserve behavior, method signatures and visibility. Keep compatible SyncEngine entry points as delegates where needed.
- Preserve the existing ProductRowReader/ProductRowWriter pattern: constructor-injected collaborators for external services.
- Checks (1-3):
  1. php -l src/SyncEngine.php src/BookingSyncFlow.php
  2. Confirm all callers still resolve to the preserved entry points.
  3. Confirm no duplicate method implementations remain.
Prohibitions:
- Do not change behavior, unrelated methods, callers beyond required compatibility updates, tests, services, DB, network, secrets, or Git history.
- Do not add dynamic dispatch or reflection.
Fail condition:
- Any behavior/signature change, unresolved dependency, duplicate implementation, or per-file added+deleted budget above 800 lines.
Budget:
- src/SyncEngine.php: 397 deleted + 0 added = 397 changed lines.
- src/BookingSyncFlow.php: 0 deleted + 397 moved lines added = 397 changed lines, excluding required constructor/wiring/delegates, which are not measurable from the source range and must be budgeted before implementation.
Roadmap:
- [ ] Extract the measured block with collaborator wiring and preserved entry points.
- [ ] Run the listed checks and confirm per-file changed-line budgets.
```

## Незакрытая зависимость

В блоке есть обращения к состоянию и методам `SyncEngine`. Зависимости по свойствам включают `store`, `kint`, `registry`, `config`, `windowDays`, `checkpointBookingRange`, `stopAfterBookingChunk`, `quarantinedBookingRefs`, `unusableBookingNumbers`, `invalidBookingCount`, `bookingStatusCache`, `guestDataCache`, `pendingWrites`, `dealFieldState`, `searchDocDetails`. Обращения к методам вне блока включают `readWithTelemetry`, `readBookingStatusRows`, `bookingRefQuarantined`, `bookingStatusForWrite`, `mappedDealId`, `unresolvedDealCreate`, `dealReconcileBlocked`, `recoverDeal`, `readDealGuestFields`, `registryDealMatches`, `statusRetryDue`, `readGuestDefer`, `cheapSignature`, `syncBookingProductRows`, `resolveBookingContacts`, `applyCompanyContacts`, `createBookingDeal`, `updateBookingDeal` и другие.

Предоставленные данные не задают, как новый класс получит эти зависимости. Передача `SyncEngine` как collaborator не решает доступ к его `private`-членам; превращение их в публичные методы — изменение интерфейса и отдельное решение. Поэтому безопасный способ wiring не установлен, а полный добавленный бюджет нового файла измерить нельзя. Лимит **800** по известному переносу соблюдается, но итоговый лимит с wiring не подтверждён.

FAIL
