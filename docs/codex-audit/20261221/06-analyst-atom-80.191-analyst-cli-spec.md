## Atom 80.191 — exact patch plan

**Scope and evidence.** Read-only source reviewed at `/tmp/opencode/kint-fresh`, HEAD `298d4e3`. The plan and audit inputs are 80.78 lines 86–92 and 80.134. `src/SyncEngine.php` and `src/ProductRowWriter.php` have uncommitted changes in the worktree; the anchors below are from HEAD via `git show 298d4e3`. The plan itself is pinned to older commit `aeb1187…` and says its interfaces and conclusions need revalidation after source drift.

**Quoted anchors.**

`bin/sync.php` in HEAD has 3 bound closures:

```php
338     $readMappedRefs = \Closure::bind(
339         function (): array {
340             return $this->db->query("SELECT kint_id FROM sync_map WHERE entity='deal'")->fetchAll(\PDO::FETCH_COLUMN);
341         },
342         $store,
343         Store::class
344     );
```

```php
416     $fetchBookings = \Closure::bind(
417         fn(): array => $this->fetchBookings(),
418         $engine,
419         SyncEngine::class
420     );
```

```php
442     $syncNumberedMappings = \Closure::bind(
443         function (string $step, array $mappings): int {
...
450             try {
451                 $this->withBillingLock($ref, $dealId, function () use ($step, $ref, $dealId, &$failed): void {
452                     try {
453                         if ($step === 'invoices') {
454                             $failed += $this->processInvoicesForBooking($ref, $dealId);
455                         } else {
456                             $failed += $this->processPaymentsForBooking($ref, $dealId);
457                         }
458                     } finally {
459                         $failed += $this->flushBatches();
460                     }
461                 });
...
468         },
469         $engine,
470         SyncEngine::class
471     );
472     if (!$syncNumberedMappings instanceof \Closure) {
...
478 if ($numberedMappings !== null && $syncNumberedMappings !== null) {
479     $steps['invoices'] = fn() => $syncNumberedMappings('invoices', $numberedMappings);
480     $steps['payments'] = fn() => $syncNumberedMappings('payments', $numberedMappings);
```

`src/Store.php` currently exposes these different projections:

```php
133 /** @return array<string, int> KINT ID => B24 ID mappings for an entity. */
134 public function listMappings(string $entity): array
...
137     'SELECT kint_id, b24_id FROM sync_map WHERE entity = ? ORDER BY kint_id'
...
141 foreach ($st->fetchAll() as $row) {
142     $mappings[(string)$row['kint_id']] = (int)$row['b24_id'];
```

```php
681 /** Returns oldest deal mappings first, optionally limited. */
682 public function getMappedDeals(?int $limit = null): array
684     $sql = "SELECT kint_id, b24_id FROM sync_map WHERE entity='deal' ORDER BY updated_at ASC, kint_id ASC";
```

The numbered CLI route’s current engine anchors are:

```php
1908 // Numbered CLI callers also use this view to resolve invoice and payment mappings.
1909 protected function fetchBookings(bool $forNumberLookup = true): array
...
1953 } elseif ($number !== '') {
1954     $row['ID'] = $ref;
1955     $row['Number'] = $number;
1956     $byNumber[$number][$ref] ??= $row;
...
1979 foreach ($byNumber as $number => $candidates) {
1980     if (count($candidates) > 1) {
1981         $this->unusableBookingNumbers[$number] = "Booking number {$number} is ambiguous";
...
1988     $bookings[] = reset($candidates);
```

Other exact engine anchors relevant to C5: `syncBooking()` begins at 1524; `withBillingLock()` is 1625; `pushStep()` is 1668; `syncInvoices()` is 1684; `syncPayments()` is 1792. The normal invoice/payment paths already perform their own booking/deal locking and batch handling. `src/SyncEngine.php` has no `Closure::bind` in HEAD; the 3 occurrences are in `bin/sync.php`.

## Per-atom status and patch plan

Estimates are changed lines from 80.78, not measured diffs. Every proposed patch is estimated at ≤80 changed lines.

| Atom | State in HEAD | Minimal patch plan and anchors | Estimate | Dependencies and packaging |
|---|---|---|---:|---|
| **C1 — mapped refs projection** | **Partial.** `listMappings()` and `getMappedDeals()` exist, but neither returns the CLI’s flat `kint_id` list with the old query’s semantics. | In `src/Store.php`, add a public deal-ref projection at/near `getMappedDeals()` that returns the flat refs from `SELECT kint_id FROM sync_map WHERE entity='deal'`. Preserve the old projection shape and order; do not substitute `listMappings()` or `getMappedDeals()` without proving their ordering matches. | 0–16 | Plan prerequisite `I`; independent of C2 after the method contract is fixed. Single-file PR. |
| **C2 — remove mapped-refs bind** | **Missing.** Bind is present at `bin/sync.php:338–344`. | Replace the closure and call with the C1 Store method. Keep the loop’s current `fetchBookingByRef()` null skip, dry-run call to `syncBooking()`, and `total/synced/skipped` summary. | 10–16 | Depends on C1. Can package with C4 in `bin/sync.php`; 80.78 gives combined upper estimate 40 lines. |
| **C3 — public number lookup** | **Partial.** `fetchBookings()` already normalizes rows and filters ambiguous/unusable numbers, but is protected and not a public refs-by-number entry point. | In `src/SyncEngine.php`, add a public method at/near `fetchBookings()` that accepts a number, uses the existing normalized booking view, selects matching refs in existing order, and returns all eligible refs. Preserve trim and canonical `ID` behavior. | 15–25 | Plan prerequisite `I`. C4 depends on it. |
| **C4 — remove number-lookup bind** | **Missing.** Bind is present at `bin/sync.php:416–420`. | Call the C3 method instead of binding `fetchBookings()`. Keep the two separate conditions/messages: booking number not found vs. no mapped deal; both continue to exit 2. Keep mapping intersection behavior. | 15–24 | Depends on C3. C2+C4 can ship as one `bin/sync.php` PR (upper estimate 40). |
| **C5 — public financial step** | **Missing.** The private work is accessed through the third bind at `bin/sync.php:442–471`. | In `src/SyncEngine.php`, expose a public numbered-financial entry that accepts the validated step and mappings, then owns the per-mapping processing currently inside the closure. Preserve booking/deal billing lock, invoice-before-payment operation selection, batch flush in `finally`, per-row exception logging, and failure counting. It must follow the invoice ACK/payment delivery rules required by 80.78, not just bypass them through private calls. | 30–50 | 80.78 and 80.134 place it after `4l–4o`; `4l` is blocked and `4m–4o` are pending in 80.134. Can share a single-file Engine PR with C3 after those prerequisites, combined estimate 45–75. |
| **C6 — route CLI through C5** | **Missing.** Closure creation/check and conditional step replacement remain at `bin/sync.php:442–480`. | Delete the bound closure and its `instanceof \Closure` guard. Set numbered invoice/payment step handlers to call the C5 public engine entry with the selected step and mappings. Preserve errors and surrounding CLI exit behavior. | 35–50 | Depends on C5. Separate `bin/sync.php` PR; bundling with C2+C4 could exceed 80 at the upper estimates. |
| **C7 — verify bind-free inputs** | **Missing as acceptance.** `bin/sync.php` has 3 binds; source-wide HEAD search finds no binds in `src/`, and no bind in `bin/sync-loop.php`. | No code change. Verify 0 `Closure::bind` occurrences across `src/` and `bin/`; review that `bin/sync-loop.php:398` phase order/resume path and the CLI mapped, numbered, dry-run, budget, and exit-code paths still route as before. | 0 | Depends on C2, C4, C6. Final review/checkpoint, not a code PR. |

**Suggested sequence:** C1 → C2; C3 → C4; complete prerequisites `4l–4o` → C5 → C6; then C7. C1 and C3 are separately gated by the plan’s `I` prerequisite. The provided 80.78 excerpt does not define `I`, so its completion status is not established by these inputs.

## Runtime and reviewer risks

- C5 changes the financial execution boundary. Reviewers should confirm lock lifetime and per-booking isolation, invoice ACK before dependent payment delivery, both batch flush paths, and no lost/double-counted failures.
- C3 must preserve the engine’s trimming, canonical ref handling, ambiguous-number filtering, and result order. C4 must retain the distinct “not found” and “no mapped deal” errors and exit code 2.
- C1 must retain the old CLI projection shape/order. The existing Store APIs have explicit, different ordering rules; treating them as interchangeable could alter mapped-only processing order.
- C7’s required runtime scenarios are specified in 80.78. No tests or live sync were run, as prohibited by the task; runtime behavior remains unverified.

## Acceptance

- Quoted current CLI, Store, and SyncEngine anchors with line numbers: **PASS**
- C1–C7 status, patch plan, estimate, dependencies, and packaging: **PASS**
- Runtime risks and reviewer checks identified: **PASS**

PASS
