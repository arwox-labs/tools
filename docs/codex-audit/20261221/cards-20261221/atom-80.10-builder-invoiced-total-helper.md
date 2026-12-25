# Atom 80.10: add pure invoiced total helper to FieldMapper
id: 80.10

## Goal
Add pure static `FieldMapper::invoicedTotalFromRows(array $rows): ?float` to /tmp/opencode/kint-b24-lego/src/FieldMapper.php so the invoice total sum over rows has one reusable implementation; no caller change yet.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/FieldMapper.php.

## Contract
Add one public static method (English PHPDoc states contract) that iterates rows, calls `self::invoiceAmount($row)`, skips rows returning null, and sums known values starting from `null`: no known amounts returns null, known `0` returns `0.0`, `100` + `50.5` returns `150.5`. It must have no I/O and no other method changes. Do not modify callers in SyncEngine yet.

## Checks
1. `php -l src/FieldMapper.php` exits 0 with no syntax errors.
2. `grep -n "function invoicedTotalFromRows" src/FieldMapper.php` returns 1 match and source shows `invoiceAmount(` call.
3. `git -C /tmp/opencode/kint-b24-lego diff --stat -- src/FieldMapper.php` shows only FieldMapper touched (cumulative working copy <=80 lines).

## Prohibitions
No other files, no callers changed, no custom tests created/modified/run, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Wrong null/zero semantics, I/O added, extra file changed, or missing verbatim evidence.

## Roadmap
- [ ] Add invoicedTotalFromRows with documented semantics
- [ ] Run php -l, grep and diff --stat evidence
