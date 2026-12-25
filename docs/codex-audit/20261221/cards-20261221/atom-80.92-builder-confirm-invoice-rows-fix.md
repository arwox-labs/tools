# Atom 80.92: fix confirmInvoiceRows after aggregate removal in 80.79

## Goal
In /tmp/opencode/kint-b24-lego/src/SyncEngine.php fix confirmInvoiceRows() so it no longer requires the removed aggregate field UF_CRM_KINT_INVOICED_TOTAL in the sent invoice command; keep all other checks and the saved snapshot including invoicedTotal.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
1) In confirmInvoiceRows() remove exactly the two conditions:
   `|| !array_key_exists('UF_CRM_KINT_INVOICED_TOTAL', $fields)`
   `|| (float)$fields['UF_CRM_KINT_INVOICED_TOTAL'] !== (float)$attempt['invoicedTotal']`
   Keep INVOICE_ID, INVOICE_AMOUNT, sentCommand equality, attemptResults true, and saveState json fields unchanged.
2) No other edits; do not restore aggregates into the invoice payload (80.79 already removed them in working tree).

## Checks
1. `php -l src/SyncEngine.php` exit 0.
2. `grep -n "UF_CRM_KINT_INVOICED_TOTAL" src/SyncEngine.php` shows the removed check no longer in confirmInvoiceRows; quote lines.
3. Diff vs pre-edit <=6 changed lines, only SyncEngine.php; report counts.

## Prohibitions
No tests created/modified/run, no other files, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
INVOICED_TOTAL still required in confirmInvoiceRows, aggregates restored to payload, >6 lines, or missing outputs.

## Roadmap
- [ ] Remove INVOICED_TOTAL check lines from confirmInvoiceRows
- [ ] Verify php -l, grep and diff count
