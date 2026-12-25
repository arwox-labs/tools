# Atom 80.180: fix recalc marker ordering per review 80.174

## Goal
Builder: in /tmp/opencode/kint-fresh/src/SyncEngine.php (current uncommitted diff = 80.87+80.88, PR branch codex/80-recalc-marker), fix blocking defect from reviewer 80.174: `billing:recalc:v1:<dealId>:<rawurlencode(ref)>` = 'pending' must be saved only after confirmed Bitrix24 success and before ackOutbox. In billing-only path (fields emptied, no B24 send) save pending then ack. In mixed path do NOT save marker before sending remaining fields; save it inside the confirmed-success branch right before `$this->store->ackOutbox(...)`. Also defer the invoices-cheap/invoices state clears to the same confirmed-success point for invoices-$dealId alias. Keep 80.88 syncPayments consumption unchanged.

## Allowed files
Only /tmp/opencode/kint-fresh/src/SyncEngine.php; read-only artifacts 10-reviewer-atom-80.174, 07-builder-atom-80.172, clone /tmp/opencode/kint-b24-lego/src/SyncEngine.php region for reference.

## Contract
1) Quote the fresh drainOutbox region lines ~1340-1475 showing pre-send block, success branch and ackOutbox call sites.
2) Implement minimal change: carry computed $recalcKey and $clearInvoiceCache flag to the confirmed-success point; on failure paths marker is never saved. Do not change other semantics.
3) `php -l src/SyncEngine.php` exit 0; `git diff --numstat HEAD -- src/SyncEngine.php` total <=80 changed lines (was 51+2; budget 27 more); quote full diff hunks changed vs previous state; only this file changed.
4) PASS/FAIL with counts.

## Checks
php -l; numstat; diff; PASS/FAIL.

## Prohibitions
No other files, no tests, no GitHub, no services/DB, no secrets, no commit/push.

## Fail condition
Syntax error, >80 total lines, marker still saved before B24 confirmation, missing outputs.

## Roadmap
- [ ] Quote drainOutbox flow and locate success/ack points
- [ ] Reorder marker/cache writes and verify php -l/numstat
