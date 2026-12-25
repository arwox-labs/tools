## Отчёт Atom 80.123

**Проверено.** Текущий `/tmp/opencode/kint-b24-lego/src/SyncEngine.php` содержит `6394` строки (`wc -l`). Диапазон группы — строки `583–888`, **306 строк включительно**. План в `docs/plans/20261214-syncengine-split.md` указывает исторический диапазон `579–886`; его границы не совпадают с текущим файлом.

Текущие якоря методов:

| Метод | Строки |
|---|---:|
| `waitingBookingDeferred` | 583–627 |
| `tightBookingSelection` | 628–693 |
| `advanceReservedDeal` | 694–726 |
| `refreshRegistryBookings` | 727–813 |
| `advanceRegistryDeal` | 814–850 |
| `saveRegistryRetry` | 851–861 |
| `deferBookingBudget` | 862–882 |
| `clearParkedDealError` | 883–888 |

### Внешние зависимости группы

Методы, вызываемые из группы, но определённые за её границами:

`admittedNewDealFields`, `bookingDealFields`, `bookingDocument`, `bookingRefQuarantined`, `cheapSignature`, `contactGuestCard`, `dealReconcileBlocked`, `independentDealAdmission`, `loadCounterpartyContacts`, `loadGuestContacts`, `mappedDealId`, `partyTypeFields`, `processBooking`, `readCounterpartyClient`, `readDealGuestFields`, `readGuestDefer`, `registryDealMatches`, `resolveNewDealContacts`, `saveDealStage`, `statusRetryDue`, `unresolvedDealCreate`, `writeDealFields`; статический вызов `FieldMapper::bookingReference`, `FieldMapper::dealFieldsFromDocument`, `FieldMapper::scalar`; константа `RequestBudget::STOP_REASON`.

Внешние свойства: `$store`, `$guestDeferNow`, `$guestDeferPeriod`, `$pendingWrites`, `$activity`, `$confirmedWaitingRef`, `$dealFieldState`.

**Передача в новый класс:** `$store` — constructor collaborator `Store`. Остальные свойства и helpers — приватный callback-контракт, переданный конструктору из `SyncEngine`: callbacks для каждого перечисленного helper, плюс значения `guestDeferNow` и `guestDeferPeriod` и операции чтения/изменения `pendingWrites`, `activity`, `confirmedWaitingRef`, `dealFieldState`. Внутренние для переносимой группы вызовы (`advanceReservedDeal`, `advanceRegistryDeal`, `saveRegistryRetry`, `deferBookingBudget`, `clearParkedDealError`) остаются методами нового класса.

Это соответствует наблюдаемому образцу `ProductRowReader` и `ProductRowWriter`: зависимость передаётся конструктору, а класс предоставляет собственный метод. Снаружи диапазона `SyncEngine.php` остаётся вызов `clearParkedDealError` на строке `2507`; builder должен заменить его вызовом нового класса или оставить делегат в `SyncEngine`. Внутри диапазона совпадений `Closure::bind`, Reflection, `call_user_func` или `call_user_func_array` не найдено.

## Builder atom card — тело

```text
Глагол: Extract.

Scope: Transfer the methods currently at src/SyncEngine.php:583-888 into waitingBookingDeferred..clearParkedDealError (new or existing). Keep behavior and call order unchanged. Update SyncEngine call sites, including the clearParkedDealError call currently at line 2507.

Allowlist: src/SyncEngine.php and waitingBookingDeferred..clearParkedDealError only. Maximum changed lines per file: 800.

Dependencies: Inject Store as a constructor collaborator. Pass the external helpers, state values and state access/update operations listed in the analyst transfer report as constructor callbacks or collaborator methods. Keep SyncEngine as the bridge for its private helpers and state. Preserve the existing external clearParkedDealError call through a SyncEngine delegate or update that caller.

Checks (1-3):
1. php -l on each changed PHP file.
2. Confirm all callers of moved methods are updated and no duplicate method implementations remain.
3. Confirm moved behavior and call order are preserved by review.

Prohibitions: No edits outside the 2 allowlisted files; no tests, services, network, secrets, commits, pushes, merges, or changes to unrelated behavior.

Fail condition: Stop and report FAIL if any dependency cannot be passed through the stated constructor/callback or collaborator contract, if dynamic invocation of a moved method is found, if behavior preservation requires scope expansion, or if the measured changed-line budget exceeds 800 in either file.

Budget, based on the measured current range: SyncEngine.php: 306 deleted + 0 added = 306 changed lines. Destination file: 306 added + 0 deleted = 306 changed lines. Total estimated changed lines: 612. Both per-file budgets are <=800. Recalculate against the actual edits before implementation.

## Roadmap

- [ ] Extract the 8 anchored methods and wire every dependency and caller within the allowlist.
- [ ] Run the 2 required PHP syntax checks and inspect callers and duplicates.
```

Гипотеза о размере актуального переносимого диапазона подтверждена измерением: `306` строк, а не исторические `294`. Бюджет на основе текущих границ — `306` изменённых строк в `SyncEngine.php` и `306` в destination-файле. Требует проверки исполнителем по фактическому diff.

PASS
