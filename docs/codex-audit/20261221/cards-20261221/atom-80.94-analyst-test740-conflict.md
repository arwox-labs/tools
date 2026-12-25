# Atom 80.94: analyst resolution for tests/test_sync.php:740 conflict

## Goal
Verify the acceptance conflict at /tmp/opencode/kint-b24-lego/tests/test_sync.php:740 (expects UF_CRM_KINT_INVOICED_TOTAL in invoices-4215) against the single-writer design where payments own totals after atom 80.79 removed aggregates from invoice payload; propose the minimal code-compatible resolution that keeps tests unchanged (bin/check.sh:63 forbids test edits).

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/tests/test_sync.php, src/SyncEngine.php, src/FieldMapper.php, plan docs. Write only own artifact in audit dir. No edits, no tests run, no GitHub/service/DB/network, no secrets.

## Contract
1) Quote test lines 730-750 and the writer code (payment projection/queuePaymentProjection, confirmInvoiceRows).
2) State whether the test fails with 80.79 behavior; quote exact assertion.
3) Give 1-2 minimal code options keeping tests unchanged, with anchors and line budget <=80, or state no code-compatible option exists (then exact owner/architect decision needed).

## Checks
Quotes with file:line; explicit verdict.

## Prohibitions
No edits outside artifact, no tests/services/network, no secrets.

## Fail condition
Unquoted conflict or unverified claim.

## Roadmap
- [ ] Quote test assertion and writer code
- [ ] State resolution options with budget
