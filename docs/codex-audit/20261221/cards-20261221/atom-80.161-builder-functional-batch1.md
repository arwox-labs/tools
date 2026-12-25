# Atom 80.161: apply accepted functional atoms 80.92+80.80+80.83 to fresh main

## Goal
Builder: on /tmp/opencode/kint-fresh/src/SyncEngine.php (main f0961bdfd10b5ed4150b316f3bf5e50b1cd1ab20) apply the accepted behavior of atoms 80.92, 80.80 and 80.83 as implemented in /tmp/opencode/kint-b24-lego/src/SyncEngine.php, adapting anchors to fresh main. No commit/push.

## Allowed files
Only /tmp/opencode/kint-fresh/src/SyncEngine.php; read-only references: /tmp/opencode/kint-b24-lego/src/SyncEngine.php and audit artifacts 07-builder-atom-80.92, 07-builder-atom-80.80, 07-builder-atom-80.83, 06-analyst-atom-80.112.

## Contract
1) 80.92: remove the 2 UF_CRM_KINT_INVOICED_TOTAL checks from confirmInvoiceRows (keep INVOICE_ID, INVOICE_AMOUNT, sentCommand equality, strict true, snapshot saveState).
2) 80.80: in payment acceptance payload remove UF_CRM_KINT_INVOICED_TOTAL/PAID_TOTAL/BALANCE before signature/queueing; signature key acceptance:{paymentId}; mapping type payment (as in clone and artifact 80.80).
3) 80.83: refreshMappedInvoices single payment pass per deal branch, invoices batch confirmed before payment projection, error accounting not conflated, min(50, limit) preserved (as in clone/artifact 80.83).
4) Quote fresh anchors and clone hunks; apply minimal hunks only; no other behavior changes.
5) `php -l src/SyncEngine.php` exit 0; `git diff --numstat HEAD -- src/SyncEngine.php` <=80 changed lines; quote diff hunks; only this file changed.
6) Report PASS/FAIL with counts.

## Checks
php -l output; numstat; full diff quoted; PASS/FAIL.

## Prohibitions
No other files, no tests, no commit/push, no services/DB/network, no secrets.

## Fail condition
Syntax error, >80 lines, unrelated change, missing atom, or missing outputs.

## Roadmap
- [ ] Quote clone hunks and fresh anchors for 80.92/80.80/80.83
- [ ] Apply minimal hunks and verify php -l/numstat/diff
