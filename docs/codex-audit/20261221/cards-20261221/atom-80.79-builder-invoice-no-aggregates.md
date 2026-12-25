# Atom 80.79: invoice payload without aggregates (80.64-A)

## Goal
Implement card 1 (80.64-A) of /root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.64-analyst-stage4-queue.md in /tmp/opencode/kint-b24-lego/src/SyncEngine.php: before queueing the invoices-{dealId} update remove UF_CRM_KINT_INVOICED_TOTAL, UF_CRM_KINT_PAID_TOTAL, UF_CRM_KINT_BALANCE from the payload while keeping invoice fields, stage and PDF; payments are the single writer of aggregates.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
Read the analyst card 1 and the code near SyncEngine.php:5075/5093; apply exactly the minimal diff removing the three aggregate keys from the invoice deal.update payload; keep invoice ID/amount, STAGE_ID, PDF and all other fields; no other behavior change.

## Checks
1. `php -l src/SyncEngine.php` exit 0.
2. `grep -n "UF_CRM_KINT_INVOICED_TOTAL\\|UF_CRM_KINT_PAID_TOTAL\\|UF_CRM_KINT_BALANCE" src/SyncEngine.php` shows the invoice payload excludes them; quote lines.
3. Diff vs pre-edit <=20 changed lines, only SyncEngine.php; report counts.

## Prohibitions
No tests created/modified/run, no other files, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Aggregate keys still sent by invoice update, invoice fields lost, >20 lines, or missing outputs.

## Roadmap
- [ ] Strip aggregate keys from invoice payload
- [ ] Verify php -l, grep and diff count
