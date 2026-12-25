# Atom 80.2: delegate invoice totals to paymentFields
id: 80.2

## Goal
In /tmp/opencode/kint-b24-lego/src/FieldMapper.php change only FieldMapper::invoiceFields() so the 3 aggregate totals are produced by self::paymentFields() instead of local duplicate arithmetic; preserve key order, 0 values and absent-value omission.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/FieldMapper.php.

## Contract
Keep signature and all invoice response keys identical. Remove the 3 local aggregate jobs (lines ~256-264): build `$totals` with `'Выставлено' => $invoicedTotal` only when `$invoicedTotal !== null`, and `'Оплачено' => $paidTotal` only when `$paidTotal !== null`. If `$totals` is non-empty call `self::paymentFields($totals)`; append from its result only keys `UF_CRM_KINT_INVOICED_TOTAL`, `UF_CRM_KINT_PAID_TOTAL`, `UF_CRM_KINT_BALANCE` in that order when `array_key_exists`. If both inputs are null do not add totals. Preserve `array_filter($fields, fn($v) => $v !== '' && $v !== null)` and invoice keys before aggregates. No duplicate formula remains in invoiceFields.

## Checks
1. `php -l src/FieldMapper.php` exits 0 with no syntax errors.
2. `grep -n "paymentFields(\$totals)\|BALANCE\|INVOICED_TOTAL\|PAID_TOTAL" src/FieldMapper.php` shows the delegation and only one formula owner.
3. `git -C /tmp/opencode/kint-b24-lego diff --stat -- src/FieldMapper.php` shows only this file changed and <=80 changed lines total.

## Prohibitions
No other files, no signature change, no tests created/modified/run as custom checks, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Key order changed, explicit 0 lost, null produces 0, duplicate aggregate formula remains, extra file changed, or missing verbatim output.

## Roadmap
- [ ] Replace local aggregate calculations in invoiceFields with paymentFields delegation
- [ ] Run php -l, grep and diff --stat evidence
