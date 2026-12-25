# Atom 80.6: simplify invoice totals merge in FieldMapper
id: 80.6

## Goal
In /tmp/opencode/kint-b24-lego/src/FieldMapper.php inside FieldMapper::invoiceFields() replace the post-paymentFields extraction loop with array union so the 3 totals have one definition path; preserve key order and behavior.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/FieldMapper.php.

## Contract
Inside `if ($totals !== [])` replace the call plus foreach list of 3 keys (current lines ~263-273) with exactly `$fields += self::paymentFields($totals);` (or equivalent single statement), keeping the same condition guard. Keep everything else, including signature, filter line and keys before totals, unchanged. No new method, no tests.

## Checks
1. `php -l src/FieldMapper.php` exits 0.
2. `git -C /tmp/opencode/kint-b24-lego diff --stat -- src/FieldMapper.php` shows only this file and <=80 changed lines.
3. `grep -n "array_key_exists('UF_CRM_KINT_INVOICED_TOTAL'\|paymentFields(\\$totals)" src/FieldMapper.php` shows no duplicated totals key loop in invoiceFields.

## Prohibitions
No other files, no tests created/modified/run as custom checks, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Key order changed, extra keys from paymentFields added, extra file changed, or missing verbatim output.

## Roadmap
- [ ] Replace totals key loop with array union
- [ ] Run php -l, diff --stat and grep evidence
