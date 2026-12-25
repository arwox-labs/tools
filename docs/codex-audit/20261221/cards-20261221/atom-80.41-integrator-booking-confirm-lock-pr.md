# Atom 80.41: open PR for syncBooking lock and confirmInvoiceRows
id: 80.41

## Goal
Create branch codex/80-booking-confirm-lock from current main (691b52d719803dc6162873a7d181e1540caab6c9 or later), update only src/SyncEngine.php with the clone version containing atoms 80.27 + 80.39, and open a PR to main; do not merge. If diff exceeds gate limits, stop and report numbers.

## Allowed files
Remote GitHub branch codex/80-booking-confirm-lock and PR; read /tmp/opencode/kint-b24-lego/src/SyncEngine.php. No local repo edits, no main tree, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `MAIN=$(gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha)`; verify main src/SyncEngine.php already contains `withBillingLock` in refreshMappedInvoices (PR #622).
2) Precondition: atom 80.39 builder finished; clone file contains both syncBooking withBillingLock and confirmInvoiceRows.
3) Create ref codex/80-booking-confirm-lock at $MAIN.
4) Get blob SHA of src/SyncEngine.php on branch; PUT rewrite from clone with message "refactor(sync): lock syncBooking billing stages and confirm invoice rows (80.27, 80.39)".
5) Verify compare $MAIN...codex/80-booking-confirm-lock lists exactly 1 file src/SyncEngine.php and numstat added+deleted <=80. If >80 or extra file: do NOT open PR; report exact numbers and stop.
6) Open PR to main with title "refactor(sync): lock syncBooking billing stages and confirm invoice rows (80.27, 80.39)" and body "Atoms 80.27+80.39: syncBooking billing stages under withBillingLock; confirmInvoiceRows saves confirmed snapshot only on strict alias ACK; 1 file changed; php -l clean."
7) Report `gh pr view <n> --json number,url,headRefOid,state` and `gh pr checks <n>` verbatim.

## Checks
1. Compare lists exactly src/SyncEngine.php with total changed <=80 lines; php -l result stated.
2. PR number, URL, head SHA and checks verbatim.
3. $MAIN recorded.

## Prohibitions
No merge, no force push, no branch deletion, no local git changes, no direct main edits, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Diff >80 lines, extra file, PR opened despite precondition failure, or missing verbatim outputs.

## Roadmap
- [ ] Verify clone has both atoms and create branch/PUT SyncEngine.php
- [ ] Check compare limits and open PR; report PR and checks
