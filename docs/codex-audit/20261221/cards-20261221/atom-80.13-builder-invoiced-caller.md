# Atom 80.13: use invoicedTotalFromRows in processInvoicesForBooking
id: 80.13

## Goal
In /tmp/opencode/kint-b24-lego/src/SyncEngine.php replace the inline total loop in processInvoicesForBooking() with `FieldMapper::invoicedTotalFromRows($valid) ?? 0.0`, preserving identical behavior.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
At current lines ~5004-5007 replace the four lines `$total = 0.0; foreach ($valid as $invoice) { $total += (float)FieldMapper::invoiceAmount($invoice); }` with exactly `$total = FieldMapper::invoicedTotalFromRows($valid) ?? 0.0;`. Keep all other code byte-identical. Both empty known totals and unknown rows yield 0.0 as before; known values sum as before.

## Checks
1. `php -l src/SyncEngine.php` exits 0 with no syntax errors.
2. `grep -n "invoicedTotalFromRows\|invoiceAmount(\\$invoice)" src/SyncEngine.php` shows one new call and no old loop.
3. `git -C /tmp/opencode/kint-b24-lego diff --stat -- src/SyncEngine.php` shows only this file (working-copy diff) and <=80 changed lines.

## Prohibitions
No other files, no signature/behavior change, no tests created/modified/run, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Old loop remains, behavior differs for null/zero, extra file changed, or missing verbatim output.

## Roadmap
- [ ] Replace inline total loop with invoicedTotalFromRows call
- [ ] Run php -l, grep and diff --stat evidence
