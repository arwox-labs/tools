# Atom 80.1: billing ownership contract for Stage 4
id: 80.1

## Goal
Read-only architecture analysis for Stage 4 (billing): fix one owner for INVOICED_TOTAL, PAID_TOTAL, BALANCE and payment fields per approved plan, and return the first bounded implementation atom.

## Allowed files
Read-only `/tmp/opencode/kint-b24-lego/src/SyncEngine.php`, `src/FieldMapper.php`, `src/Store.php`, `tests/test_sync.php`, and docs/plans/20261214-syncengine-split.md. No repository edits, no DB/PM2/Bitrix24, no secrets.

## Contract
Inspect current code by function names (line numbers shifted after atom 79): invoice, payment, acceptance and confirmation paths, especially `processInvoicesForBooking`, `paidTotalForBooking`, `processPaymentsForBooking`, `applyAcceptances`, `invoiceSignatureReady`, `withInvoiceStage`, `rememberBillingSignature`, and `savePendingBatchStates`. Produce a table for each shared field (`UF_CRM_KINT_INVOICED_TOTAL`, `PAID_TOTAL`, `BALANCE`, `PAYMENT_ID`, `PAYMENT_NUMBER`, `PAYMENT_DATE`, `PAID_AMOUNT`): current writers `path:line`, source and presence/none/zero rule, allowed order, confirmation location, signature/key. Name the single owning module/class boundary (reuse existing classes; no duplicate), state the minimal public interface, and list every call site that must change. Identify conflicting orders/duplicates and what must be preserved. Propose the first atom: exact files (<=3), goal, <=80-line diff scope, exact existing check command; no new tests.

## Checks
1. Artifact table covers all 7 shared fields with `path:line` citations at current files.
2. Names one owner and minimal interface, no duplicate implementation proposal.
3. First atom has explicit files, <=80-line scope, and existing check command.

## Prohibitions
No code/config edits, no custom tests, no DB/PM2/Bitrix24, no network, no secrets.

## Fail condition
Any field without citation, guessed rule, missing owner or missing first atom.

## Roadmap
- [ ] Read billing write paths and map all 7 shared fields
- [ ] State single owner interface and first bounded atom
