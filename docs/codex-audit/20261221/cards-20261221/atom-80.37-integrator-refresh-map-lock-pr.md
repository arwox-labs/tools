# Atom 80.37: open PR for SyncEngine refreshMappedInvoices billing lock
id: 80.37

## Goal
Create branch codex/80-refresh-map-lock from current main, update only src/SyncEngine.php with the clone version wrapping refreshMappedInvoices in withBillingLock, and open a PR to main; do not merge.

## Allowed files
Remote GitHub branch codex/80-refresh-map-lock and PR; read /tmp/opencode/kint-b24-lego/src/SyncEngine.php. No local repo edits, no main tree, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `MAIN=$(gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha)`.
2) Create ref codex/80-refresh-map-lock at $MAIN; if exists, reuse only if head is $MAIN.
3) Get blob SHA of src/SyncEngine.php on branch.
4) PUT only src/SyncEngine.php from /tmp/opencode/kint-b24-lego/src/SyncEngine.php with message "refactor(sync): lock refreshMappedInvoices per billing pair (80.33)".
5) Verify compare $MAIN...codex/80-refresh-map-lock lists exactly 1 file src/SyncEngine.php and numstat added+deleted <=80 (expected 8).
6) Open PR to main: title "refactor(sync): lock refreshMappedInvoices per billing pair (80.33)", body "Atom 80.33: refreshMappedInvoices row work from crm.deal.get through touchMappedDeal and flushBatches runs under withBillingLock; 1 file changed (8 lines); php -l clean."
7) Report `gh pr view <n> --json number,url,headRefOid,state` and `gh pr checks <n>` verbatim.

## Checks
1. Compare lists exactly src/SyncEngine.php with total changed <=80 lines.
2. PR number, URL, head SHA and checks verbatim.
3. $MAIN recorded.

## Prohibitions
No merge, no force push, no branch deletion, no local git changes, no direct main edits, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Extra file in compare, numstat >80, PR missing, or missing verbatim outputs.

## Roadmap
- [ ] Create branch from main and PUT SyncEngine.php
- [ ] Verify compare and open PR; report PR and checks
