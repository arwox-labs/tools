# Atom 80.137: analyst test criterion matrix vs clone changes

## Goal
Read-only analyst: compare tests/test_sync.php expectations for invoices/payments/PDF/acceptance (lines around 700-780 and grep for UF_CRM_KINT_INVOICED_TOTAL, PAID_TOTAL, BALANCE, FILES, payment-projection, acceptance) with current clone /tmp/opencode/kint-b24-lego/src/SyncEngine.php behavior changed by atoms 80.79-80.92. Produce an exact pass/fail prediction matrix and name which clone changes would make tests red if the suite runs on a writable filesystem.

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/tests/test_sync.php and src/SyncEngine.php, audit artifacts 80.94. Print report to stdout; do NOT create or edit files. No tests run, no network/secrets/GitHub.

## Contract
1) Quote every test assertion line that depends on invoice alias aggregates or PDF pending behavior.
2) Quote corresponding clone SyncEngine lines (current numbers) showing new behavior.
3) Matrix: assertion -> expected by test -> actual after clone changes -> RED/GREEN/UNKNOWN.
4) Recommend minimal code-compatible fix keeping tests unmodified, with anchor and <=80-line budget, or state conflict requires reverting specific clone hunk (name it).
5) End with single line PASS or FAIL.

## Checks
Quoted lines; matrix; recommendation; PASS/FAIL.

## Prohibitions
No edits, no tests run, no network/secrets/GitHub.

## Fail condition
Missing quotes or unverified predictions.

## Roadmap
- [ ] Quote test assertions and clone behavior
- [ ] Output RED/GREEN matrix and minimal fix recommendation
