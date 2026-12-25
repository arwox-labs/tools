# Atom 80.53: require zero invoice filtering failures for pending attempt
id: 80.53
note: fixes reviewer 80.52 P1 on PR #625 (incomplete set could be recorded as confirmed)

## Goal
In /tmp/opencode/kint-b24-lego/src/SyncEngine.php change only the candidate completeness condition in processInvoicesForBooking so pendingInvoiceAttempts is registered only when $failures === 0 (no rejected invoice rows), then report evidence.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
At the candidate condition added by atom 80.44 (current ~line 5120):
`if ($rows !== [] && count($rows) === count($valid) && $invoicedTotal !== null) {`
prepend `$failures === 0 &&` so it becomes exactly:
`if ($failures === 0 && $rows !== [] && count($rows) === count($valid) && $invoicedTotal !== null) {`
Do not change anything else; sent fields/commands remain identical; when $failures > 0 no pendingInvoiceAttempts entry is stored (the earlier unset remains).

## Checks
1. `php -l src/SyncEngine.php` exits 0.
2. `grep -n '\$failures === 0 && \$rows !== \[\]' src/SyncEngine.php` shows the exact new condition once.
3. Diff of atom relative to pre-edit file is <=80 added+deleted lines (expected 1 changed line); only SyncEngine.php changed.

## Prohibitions
No other files/lines, no new helpers, no tests created/modified/run, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Condition unchanged or altered elsewhere, candidate still stored with failures, >80 diff lines, or missing verbatim output.

## Roadmap
- [ ] Prepend $failures === 0 to candidate completeness condition
- [ ] Run php -l, grep and diff evidence
