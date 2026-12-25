# Atom 80.127: run existing test suite against clone

## Goal
Read-only analyst: run the existing test suite `php tests/test_sync.php` in /tmp/opencode/kint-b24-lego and report exact pass/fail results, particularly the 15-invoices case (invoices-4215 UF_CRM_KINT_INVOICED_TOTAL) and any invoice/payment/PDF/acceptance assertions failing after atoms 80.79-80.92.

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/**; you may execute `php tests/test_sync.php` only (no file edits). Print full report to stdout; do NOT create or edit files. No other commands that write files, no services/network/secrets, no GitHub.

## Contract
1) Record the exact command and exit code, and quote the last 30 lines of output (including any assertion/failure messages with line numbers).
2) Map each failure to the responsible atom/anchor (quote src/SyncEngine.php lines) and state whether it contradicts tests/test_sync.php (file must not be edited).
3) End with single line PASS (suite green) or FAIL (suite red, list failing assertion count).

## Checks
Command, exit code, verbatim failing lines, PASS/FAIL.

## Prohibitions
No edits, no test changes, no network/DB/services/GitHub, no secrets.

## Fail condition
Missing command output or unverified claim.

## Roadmap
- [ ] Run php tests/test_sync.php and capture result
- [ ] Map failures to atoms and report PASS/FAIL
