## Atom 80.121 — transfer analysis

### Evidence

- Current `src/SyncEngine.php` size: **6394 lines** (`wc -l`).
- The requested group currently spans **2289–2644**, inclusive (**356 lines**):
  - `confirmedRegistryEnrichment`: 2289
  - `registryDealMatches`: 2297
  - `bookingDealFields`: 2317
  - `reconcileRegistryDeal`: 2332
  - `dealReconcileBlocked`: 2441
  - `dealWriteBlocked`: 2446
  - `clearDealReconcileBlock`: 2456
  - `unresolvedDealCreate`: 2463
  - `recoverDeal`: 2471
  - `confirmDeal`: 2493
  - `createBookingDeal`: 2510
  - `bookingHasCommunication`: 2529
  - `updateBookingDeal`: 2603

The measured transfer is 356 added lines and 356 deleted lines in `src/SyncEngine.php` (712 total, within its 800-line limit). The destination is new, so its estimated budget is 356 added + 0 deleted = 356, within limit. These are estimates based on the measured source span; destination formatting and any adapter code could change them.

### External dependencies and transfer path

Calls among the listed methods are internal to the group. The following references leave it:

- **Existing SyncEngine state/properties:** `store`, `config`, `enumIds`, `waitingSources`, `confirmedWaitingRef`. These need collaborator constructor inputs or explicit public SyncEngine methods for state operations. `config` and `store` can follow the existing reader/writer constructor-collaborator pattern. No concrete collaborator boundary for the other state is established by the inspected plan.
- **SyncEngine methods:** `assertWritable`, `mappedDealId`, `createdB24Id`, `readBatchWithTelemetry`, `rememberDealEnum`, `saveRegistryRetry`, `clearParkedDealError`, `readGuestDefer`, `saveDealFields`, `saveDealStage`, `writeDealFields`, `recordDataChange`, `retryGuestDealWrite`, `createDeal`, `admittedNewDealFields`, `bookingGuestRows`, `contactGuestCard`, `loadGuestContacts`, `loadCounterpartyContacts`, `provedCounterpartyClient`, `relatedPersonCommunication`. Calls to these require constructor collaborators or public SyncEngine methods. The inspected plan does not specify those interfaces.
- **Same-class methods outside the span:** `sourcePhone`, `sourceEmail`, `isTargetedNotFound`, and `bookingNumber`; these also need an explicit route.
- **Static helpers/constants:** `FieldMapper::{SOURCED_FIELD, bookingReference, bookingToDealFields, individualId, scalar}`, `RequestBudget::STOP_REASON`, and `CompanyService::counterpartyReference`. These can remain static references if their classes remain available.

`ProductRowReader` and `ProductRowWriter` demonstrate a constructor-injected `B24Client` collaborator for a narrow transport responsibility. The group’s broader dependencies do not yet have a verified equivalent interface. I found no `Closure::bind`, reflection, or `call_user_func` references in the inspected span.

### Builder atom card body

```text
Verb: Extract

Allowed files:
- src/SyncEngine.php
- src/DealReconciliation.php (new destination)

Contract:
Move the current DealReconciliation.php group, currently anchored at src/SyncEngine.php:2289–2644, into DealReconciliation.php. Preserve existing behavior, signatures observed by callers, exception behavior, state keys, write ordering, and retry/reconciliation behavior. Update all callers and remove the moved implementations from SyncEngine.php.

Dependencies:
Before implementation, define explicit constructor collaborators or public SyncEngine methods for every external dependency listed in the transfer analysis. Follow the ProductRowReader/ProductRowWriter pattern where a collaborator owns a narrow responsibility. Do not rely on new private-method access across classes. If any dependency cannot be routed explicitly while preserving behavior, stop and report it as a blocker.

Budget:
- src/SyncEngine.php: 356 added + 356 deleted = 712 changed lines (limit 800).
- src/DealReconciliation.php: estimated 356 added + 0 deleted = 356 changed lines (limit 800).
Recalculate from the actual diff; stop if either file exceeds 800 changed lines.

Checks:
1. Run php -l on both files.
2. Confirm every caller is updated and no caller still targets a removed method.
3. Confirm moved methods have no duplicate implementations.

Prohibitions:
Do not modify files outside the allowlist. Do not change behavior, run service/database operations, access secrets, use network, commit, push, or merge.

Fail condition:
Stop if a dependency has no explicit route, behavior cannot be preserved, a moved method has a hidden dynamic call, a caller remains unupdated, or either file exceeds 800 changed lines.

Roadmap:
- [ ] Define and verify explicit routes for all external dependencies.
- [ ] Move the group and update callers within the per-file budgets.
- [ ] Run the listed checks and record their results.
```

**Unresolved blocker:** the inspected plan does not define explicit routes for the group’s SyncEngine methods/state and same-class helpers. Therefore the dependency acceptance check is not met.

FAIL
