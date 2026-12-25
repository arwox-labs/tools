## Atom 80.114 — аналитический разбор

**Вердикт: данных недостаточно для безопасной передачи группы целиком.** Источники задают разные границы ответственности: запрос охватывает `processInvoicesForBooking`–`paidTotalForBooking`, а план разделяет часть этих методов между счетами/PDF, сделками, статусами и платежами.

### Измеренные anchors

`wc -l /tmp/opencode/kint-b24-lego/src/SyncEngine.php`:

```text
6394 /tmp/opencode/kint-b24-lego/src/SyncEngine.php
```

Фактические методы группы и текущие строки:

| Метод | Строки |
|---|---:|
| `processInvoicesForBooking` | 5076–5252 |
| `syncBookingProductRows` | 5254–5279 |
| `withInvoiceStage` | 5281–5308 |
| `invoiceSignatureReady` | 5310–5328 |
| `commentPaymentsForBooking` | 5330–5409 |
| `timelineCommentExists` | 5411–5414 |
| `logCommentEvent` | 5416–5424 |
| `timelineCommentId` | 5426–5429 |
| `createdB24Id` | 5431–5448 |
| `finishCommentEvent` | 5450–5469 |
| `attachInvoicePdf` | 5471–5577 |
| `invoicePrintFormReference` | 5579–5608 |
| `paidTotalForBooking` | 5611–5640 |

Диапазон для расчёта переноса — **5076–5640 включительно, 565 строк**. Исторический план всё ещё описывает другие anchors и отдельно относит `syncBookingProductRows` к сделкам, `withInvoiceStage` к статусам, `commentPaymentsForBooking` к платежам, а `paidTotalForBooking` — к платежам. Смещения зафиксированы измерением текущего файла; план — `docs/plans/20261214-syncengine-split.md`, строки 31–35.

### Внешние зависимости группы

- **Базовые конструкторные зависимости:** `KintClient $kint`, `B24Client $b24`, `Store $store`. Уже применяемый образец — `ProductRowReader($this->b24)` и `ProductRowWriter($this->b24)` в `SyncEngine.php:2824–2840`.
- **Можно передать конструкторному collaborator:** `CrmLookup` (создаётся из `$b24`) и `LazyGate` (создаётся из `$store`). Вызовы `FieldMapper::*` — статические; `TimelineComments` создаётся с `CrmLookup`.
- **Внешние методы, требующие публичного фасада `SyncEngine` или callbacks:** `assertWritable`, `bookingRefQuarantined`, `dealReconcileBlocked`, `unresolvedDealCreate`, `readWithTelemetry`, `recordDataChange`, `rememberBillingSignature`, `unchangedBilling`, `documentGuests`, `syncDealProductRows`, `fetchBookingStatus`, `closeOnPaid`, `statusEnumId`.
- **Состояние, требующее явного контракта передачи:** `pendingWrites`, `pendingPdfState`, `pendingCommentEvents`, `pendingBatchStates`, `pendingBillingMappings`, `pendingInvoiceAttempts`, а также кэш `invoicePrintFormReference`. В текущем коде это приватное изменяемое состояние `SyncEngine`; план передачи ссылок, владельца состояния или публичных методов доступа не задаёт.
- **Скрытые динамические вызовы:** в диапазоне и файле не найдены `Closure::bind`, `Reflection` или `call_user_func`.

Неразрешённая зависимость здесь не отдельный недостающий класс, а контракт на приватное состояние и helper-вызовы при передаче через границы модулей, которые план закрепляет за разными владельцами.

### Builder atom card — тело

```markdown
# Atom 80.114: Move InvoiceSync group

## Verb
Move

## Allowed files
- `src/SyncEngine.php`
- `src/InvoiceSync.php` (new collaborator)

## Contract
Move the current `processInvoicesForBooking` through `paidTotalForBooking` group from `src/SyncEngine.php` into `src/InvoiceSync.php`, preserving existing behavior, call order, signatures at public entry points, error handling, queue aliases, and state updates.

Use the existing collaborator pattern: inject `KintClient`, `B24Client`, and `Store`; derive `CrmLookup` and `LazyGate` from those collaborators where applicable. Keep `FieldMapper` static calls and `TimelineComments` behavior unchanged.

Before implementation, resolve ownership and access for all private `SyncEngine` helpers and mutable pending state used by the group. Required external helpers are `assertWritable`, `bookingRefQuarantined`, `dealReconcileBlocked`, `unresolvedDealCreate`, `readWithTelemetry`, `recordDataChange`, `rememberBillingSignature`, `unchangedBilling`, `documentGuests`, `syncDealProductRows`, `fetchBookingStatus`, `closeOnPaid`, and `statusEnumId`. Required state includes `pendingWrites`, `pendingPdfState`, `pendingCommentEvents`, `pendingBatchStates`, `pendingBillingMappings`, `pendingInvoiceAttempts`, and `invoicePrintFormReference`.

The existing split plan assigns `syncBookingProductRows` to deals, `withInvoiceStage` to statuses, and `commentPaymentsForBooking` and `paidTotalForBooking` to payments. Do not silently change those ownership assignments: get an explicit boundary resolution in the task before moving the full range.

Current measured source range: `SyncEngine.php:5076-5640`, 565 lines.

## Checks
1. Run `php -l` on `src/SyncEngine.php` and `src/InvoiceSync.php`.
2. Verify all existing callers are updated and public entry-point behavior is preserved.
3. Verify no moved method remains duplicated in `SyncEngine.php`.

## Prohibitions
- Change only `src/SyncEngine.php` and `src/InvoiceSync.php`.
- Do not change behavior or public caller contracts.
- Do not add services, database access, network calls, secrets, or custom tests.
- Do not leave duplicate methods or bypass existing write guards and telemetry.

## Fail condition
Stop without claiming completion if ownership is unresolved, any dependency or mutable state has no explicit receiving contract, a caller is missed, methods are duplicated, behavior changes, or the changed-line budget is exceeded.

## Budget
- `src/SyncEngine.php`: 565 deleted lines + at most 235 added/refactor lines = 800 changed lines maximum.
- `src/InvoiceSync.php`: 565 added moved lines + at most 235 constructor/wiring lines = 800 changed lines maximum.
- Count added + deleted lines per file; do not exceed 800 for either file.

## Roadmap
- [ ] Resolve module ownership and the receiving contract for private helpers and pending state.
- [ ] Move the approved method set and update callers within the per-file budgets.
- [ ] Run the listed checks and confirm no duplicate methods remain.
```

**Бюджет по измеренным диапазонам:** `SyncEngine.php` — 565 удаляемых строк + не более 235 строк проводки = 800; `InvoiceSync.php` — 565 переносимых строк + не более 235 строк конструктора/проводки = 800. Это расчётный лимит, не результат фактической реализации.

Проверки не запускались: задача read-only. Артефакт напечатан в stdout; файлы не записывались.

FAIL
