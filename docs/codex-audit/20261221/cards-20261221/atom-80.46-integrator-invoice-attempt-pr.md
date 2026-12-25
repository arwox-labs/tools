# Atom 80.46: open PR for invoice attempt producer
id: 80.46

## Goal
Create branch codex/80-invoice-attempt from current main, update only src/SyncEngine.php with the clone version adding pendingInvoiceAttempts producer, and open a PR to main; do not merge.

## Allowed files
Remote GitHub branch codex/80-invoice-attempt and PR; read /tmp/opencode/kint-b24-lego/src/SyncEngine.php. No local repo edits, no main tree, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `MAIN=$(gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha)` (expected 031d2e732d192ea31a2278050d47ae7612887d32).
2) Create ref codex/80-invoice-attempt at $MAIN; if exists reuse only if head is $MAIN.
3) Get blob SHA of src/SyncEngine.php on branch; PUT rewrite from clone with message "feat(sync): record pending invoice attempt for full candidates (80.44)".
4) Verify compare $MAIN...codex/80-invoice-attempt lists exactly 1 file src/SyncEngine.php and numstat added+deleted <=80 (expected 36).
5) Open PR to main: title "feat(sync): record pending invoice attempt for full candidates (80.44)", body "Atom 80.44: processInvoicesForBooking registers pendingInvoiceAttempts only for complete row candidates; partial sends keep existing fields; 1 file changed (36 lines); php -l clean."
6) Report `gh pr view <n> --json number,url,headRefOid,state` and `gh pr checks <n>` verbatim.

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
