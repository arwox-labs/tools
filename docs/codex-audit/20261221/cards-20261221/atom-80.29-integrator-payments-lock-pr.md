# Atom 80.29: open PR for SyncEngine syncPayments billing lock
id: 80.29

## Goal
Create branch codex/80-payments-lock from current main, update only src/SyncEngine.php with the clone version wrapping syncPayments() in withBillingLock, and open a PR to main; do not merge.

## Allowed files
Remote GitHub branch codex/80-payments-lock and PR; read /tmp/opencode/kint-b24-lego/src/SyncEngine.php. No local repo edits, no main tree, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `MAIN=$(gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha)`.
2) Create ref codex/80-payments-lock at $MAIN; if it exists, reuse only if head is $MAIN.
3) Get blob SHA of src/SyncEngine.php on the branch.
4) PUT only src/SyncEngine.php from /tmp/opencode/kint-b24-lego/src/SyncEngine.php with message "refactor(sync): lock syncPayments per billing pair (80.26)" (use stdin/file body for large content).
5) Verify compare $MAIN...codex/80-payments-lock lists exactly 1 file src/SyncEngine.php.
6) Open PR to main: title "refactor(sync): lock syncPayments per billing pair (80.26)", body "Atom 80.26: syncPayments wraps processPaymentsForBooking and flushBatches in withBillingLock per (ref, dealId); 1 file changed; php -l clean."
7) Report `gh pr view <n> --json number,url,headRefOid,state` and `gh pr checks <n>` verbatim.

## Checks
1. Compare lists exactly src/SyncEngine.php.
2. PR number, URL, head SHA and checks verbatim.
3. $MAIN recorded.

## Prohibitions
No merge, no force push, no branch deletion, no local git changes, no direct main edits, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Extra file in compare, PR missing, >80 changed lines in SyncEngine.php vs main, or missing verbatim outputs.

## Roadmap
- [ ] Create branch from main and PUT SyncEngine.php
- [ ] Verify compare and open PR; report PR and checks
