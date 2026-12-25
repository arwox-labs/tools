# Atom 80.58: offline independent review of PR 626 at head 5c4dd1a8

## Goal
Independently verify PR #626 at head SHA 5c4dd1a88a00afd6fc739792855efc7476176c6e from the snapshot of atom 80.57 and the read-only clone, and emit the §83 verdict line.

## Allowed files
Read-only: /root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.57-integrator-payment-projection-pr.md (snapshot), /tmp/opencode/kint-b24-lego/src/SyncEngine.php. No edits, no network, no merge, no PR edits, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Read snapshot 80.57; if missing/empty return FAIL citing that.
2) Verify verbatim in snapshot: PR 626 state OPEN at head 5c4dd1a88a00afd6fc739792855efc7476176c6e, base/main 89b79d332e9a7808a0a9b7a9def1a794fec160a2, `gh pr checks 626` test pass on that head, Actions completed/success with head_sha equal, compare exactly 1 file src/SyncEngine.php additions+deletions 58 <=80, no tests/other files, GitHub and clone sha256 equal.
3) Review diff against atom 80.47 contract: new private queuePaymentProjection(kintBookingId, dealId, status, force=false): confirmed snapshot key billing:invoice-rows:v1:<dealId>:<rawurlencode(ref)> validated (is_array, dealId, ref, invoicedTotal is_numeric) sets source Выставлено=float(invoicedTotal) and unsets ИтогоНачислено, 0.0 preserved; no valid snapshot + pendingInvoiceAttempts['invoices-<dealId>'] unsets Выставлено and ИтогоНачислено; else status unchanged; ledger fields = FieldMapper::paymentFields(source); stateKey payment-projection:<dealId>; marker sha256(json_encode([fields, snapshotRowsHash], JSON_THROW_ON_ERROR)); force clears state; queues payment-<paymentId> alias only if fields non-empty and lazy unchangedSince false; processPaymentsForBooking calls it, keeps acceptancesComplete/signature/return semantics; no other behavior changed; no duplicate leftover inline block.
4) Recompute `sha256sum /tmp/opencode/kint-b24-lego/src/SyncEngine.php`, grep for `payment-projection:` and `function queuePaymentProjection`, run `php -l` (exit 0).
5) End with exactly one line:
   `REVIEW: sha=5c4dd1a88a00afd6fc739792855efc7476176c6e verdict=<PASS|FAIL> rc=<0|1>`
   PASS/rc=0 only if 2-4 all pass; else FAIL citing failing evidence verbatim.
6) No network attempts.

## Checks
1. Snapshot SHA/state/CI/base verbatim.
2. Hash equality, file count/budget and diff scope proven.
3. Final REVIEW line with exact SHA.

## Prohibitions
No edits, no merge, no PR edits, no network bypass, no tests created/modified/run, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Wrong/absent SHA, hash mismatch, contract defect (snapshot overrides paid, 0.0 dropped, status total under pending attempt, per-payment state key, leftover duplicate queuing), or self-contradicting verdict.

## Roadmap
- [ ] Verify snapshot invariants, hashes and local code points
- [ ] Review diff against 80.47 contract and emit REVIEW line
