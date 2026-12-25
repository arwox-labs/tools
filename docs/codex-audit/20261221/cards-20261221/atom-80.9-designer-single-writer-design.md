# Atom 80.9: design single-writer billing route after 80.6
id: 80.9

## Goal
Read-only architecture design for making the payments module the single computer/writer of INVOICED_TOTAL, PAID_TOTAL and BALANCE after 80.2/80.6, with invoices passing confirmed data. Return an ordered <=80-line atom sequence and the exact next atom, preserving standalone syncInvoices, batch confirmation, partial failure and repeat.

## Allowed files
Read-only `/tmp/opencode/kint-b24-lego/src/SyncEngine.php`, `src/FieldMapper.php`, `src/Store.php`, `tests/test_sync.php`, `docs/plans/20261214-syncengine-split.md`. No edits, DB/PM2/Bitrix24, network, secrets.

## Contract
Reuse existing classes and public/protected entry points; no duplicate module. Solve: (1) how invoice path transfers confirmed invoice rows/totals and how payment path recomputes/writes the 3 totals; (2) confirmation evidence across `invoices-{dealId}` and `payment-{paymentId}` alias so a stale or replayed command cannot overwrite fresher amounts; (3) source priority when invoice and acceptance/status disagree; (4) trigger for standalone `syncInvoices()` and `refreshMappedInvoices()`; (5) preservation of explicit 0, unknown payment, partial batch failure, signatures/mappings, and no extra comments or empty updates. List each atom: file(s), exact function(s), diff budget <=80, behavior proof and rollback. Name the first atom precisely with current line citations.

## Checks
1. All 5 listed design points answered with `path:line` citations.
2. Ordered atom sequence with <=80-line budgets and first atom exact.
3. Existing checks named only; no custom tests.

## Prohibitions
No code/config edits, no custom tests, no DB/PM2/Bitrix24, no network, no secrets.

## Fail condition
Any design point unanswered, missing citations, or unsequenced implementation.

## Roadmap
- [ ] Model invoice-to-payment data handoff and confirmation evidence
- [ ] Return ordered atom sequence and exact next atom
