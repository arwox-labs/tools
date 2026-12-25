# Atom 80.170 — read-only map

The requested commit exists: `f0961bd fix(sync): flush invoices before payments in syncBooking (80.81) (#629)`. The checkout’s current `main` HEAD is `aeb1187 Merge pull request #608 from arwoxbx24/codex/ddh-gate-fix`; it is marked `behind 43` and has a modified `docs/plans/20261214-syncengine-split.md`. I inspected `src/SyncEngine.php` from the requested `f0961bdf` commit with read-only `git show`.

## Quoted anchors at `f0961bdf`

- `src/SyncEngine.php:5570` — signature:  
  `protected function processPaymentsForBooking(string $kintBookingId, int $dealId, bool $force = false): int`
- `src/SyncEngine.php:5595–5600` — force handling:  
  `$key = 'payments-cheap:' . $kintBookingId;`  
  `if ($force) { $this->store->saveState($key, ''); }`  
  The forced refresh then bypasses the unchanged-signature early return.
- `src/SyncEngine.php:1731–1757` — `syncPayments()` takes the billing lock and flushes in `finally`, but calls `processPaymentsForBooking($ref, $dealId)` without a force argument. It contains no `billing:recalc` read or clear.
- `src/SyncEngine.php:1442–1457` — after a successful batch result, the outbox path records the delivered change and calls `ackOutbox()`. No recalc marker write occurs before ACK.
- `src/SyncEngine.php:1713–1717` — repair accounting:  
  `$failures += $this->processInvoicesForBooking($kintId, $dealId);`  
  `$failures += $this->processPaymentsForBooking($kintId, $dealId, true);`
- `src/SyncEngine.php:5573–5575` — the payment processor returns `1` for quarantined or blocked bookings. It also returns `1` when mapped payment fields are present (`:5611`), so the return value is not a failure-only count.

No `billing:recalc`, `forceRecalc`, or `recalcKey` match exists in the `f0961bdf` version of `src/SyncEngine.php`.

## Atom status

| Atom | Verdict | Evidence |
|---|---|---|
| **80.87** marker written before ACK | **Missing** | The confirmed outbox path reaches `ackOutbox()` at `src/SyncEngine.php:1457`, with no marker write in that success path. The 80.87 builder artifact describes the absent behavior, but its line references are from another clone and do not match this commit. |
| **80.88** `syncPayments` consumes marker | **Partial** | `syncPayments()` already locks each booking and flushes after processing (`:1741–1748`), but it does not read a marker, pass `true` for forced recalc, or clear a marker after confirmed completion. |
| **4o** repair result/error accounting | **Partial** | The repair queue exists (`:1693–1716`), but adds the payment processor’s mixed-purpose integer to `$failures`. The 80.134 artifact labels 4o pending and cites an “incorrect addition of errors and processing result.” Its referenced 80.78 criterion was not in the allowed inputs, so its precise intended counting contract cannot be verified here. |

## Minimal change plan and dependencies

- **80.87:** In the successful mapped deal-update path, identify billing fields, remove the 3 financial aggregate fields from mixed outbox updates so `syncPayments()` can recalculate them, and persist `billing:recalc:v1:<dealId>:<encoded booking ref>` as `pending` after B24 success but before `ackOutbox()`. Leave failed or identity-ambiguous rows unacknowledged. This is a single-file change in `src/SyncEngine.php`; it depends on confirming the exact 3 field names and the marker’s intended treatment for payment-only versus mixed commands.
- **80.88:** Inside the existing per-booking billing lock, read the marker, pass the pending state as `$force`, and clear it only after payment processing and a confirmed batch flush. Keep failures from clearing it. This is also a single-file change. It depends on the marker format from 80.87 and on `flushBatches()` confirmation semantics.
- **4o:** The narrow candidate is to stop adding the payment processor’s return value directly to `$failures` at `:1716`; exceptions are already counted by the surrounding catch at `:1719–1721`. However, because the processor returns `1` both for queued fields and for a blocked booking (`:5573–5575`, `:5611`), the safe exact change depends on the intended meaning of the 80.78 result contract. That contract was not available in the allowed files. I cannot establish a complete, verified 4o patch plan from the available evidence.

The three changes can be confined to `src/SyncEngine.php`; the 80.87/80.88 marker path is structurally compatible with the 80-line budget, but I cannot verify a combined changed-line count or call 4o’s exact plan self-contained without the missing result contract. No files were written and no tests, network calls, or service/DB operations were run.

**Analysis completeness: PASS**
