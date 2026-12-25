# Atom 80.16: exact code contract for withBillingLock and confirmInvoiceRows
id: 80.16

## Goal
Read-only design of the exact next implementation atoms from 80.9: specify `withBillingLock()` and `confirmInvoiceRows()` in `src/SyncEngine.php` down to signatures, lock mechanism, state keys, error handling and call sites, without code edits.

## Allowed files
Read-only `/tmp/opencode/kint-b24-lego/src/SyncEngine.php`, `src/Store.php`, `src/FieldMapper.php`, `bin/sync.php`, `bin/sync-loop.php`, `tests/test_sync.php`. No edits, DB/PM2/Bitrix24, network, secrets.

## Contract
`sync-loop.php` already holds `<dbPath>.lock` while calling syncBooks/syncInvoices/syncPayments; `syncBooking()` calls `acquireBookingLock($heldLock)` and holds the lock handle. Design `withBillingLock()` to serialize billing per (ref, dealId) across invoice/payment sends and ACK, stay reentrant/compatible when push lock is already held, and release on exception. State whether to use existing DB lock, per-pair file lock, or static/inter-instance guard, with exact code shape and test/CLI implications. Design `confirmInvoiceRows()`: input, verification that invoice alias ACK was strictly true for exact attempt, stored state keys, how confirmed rows/amounts are persisted via Store, failure behavior and rollback. Cite current `path:line` references. Keep each atom <=80 changed lines and one function/file; no new tests, reuse existing checks.

## Checks
1. Lock mechanism choice cites existing lock code and avoids self-deadlock inside sync-loop and syncBooking.
2. Exact signatures plus call sites for both functions with state keys and failure paths.
3. Each atom has <=80-line budget and rollback; no edits claimed.

## Prohibitions
No code/config edits, no custom tests, no DB/PM2/Bitrix24, no network, no secrets.

## Fail condition
Unspecified lock semantics, self-deadlock risk, missing call sites/state keys, or missing citations.

## Roadmap
- [ ] Decide lock implementation compatible with loop and push locks
- [ ] Specify both function contracts and call sites with rollback
