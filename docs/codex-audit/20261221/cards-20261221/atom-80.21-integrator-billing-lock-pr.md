# Atom 80.21: open PR for SyncEngine withBillingLock helper
id: 80.21

## Goal
Create branch codex/80-billing-lock from current main, update only src/SyncEngine.php with the clone version adding billingLock fields and withBillingLock(), and open a PR to main; do not merge.

## Allowed files
Remote GitHub branch codex/80-billing-lock and PR; read /tmp/opencode/kint-b24-lego/src/SyncEngine.php. No local repo edits, no main tree, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `MAIN=$(gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha)` and verify main `src/Store.php` raw content contains `readonly string $path` (canonical path property prerequisite).
2) Create ref `codex/80-billing-lock` at $MAIN via `gh api repos/arwoxbx24/kint-b24/git/refs -f ref=refs/heads/codex/80-billing-lock -f sha=$MAIN` (if exists, reuse only if head is $MAIN).
3) Read blob SHA `SHA=$(gh api repos/arwoxbx24/kint-b24/contents/src/SyncEngine.php?ref=codex/80-billing-lock --jq .sha)`.
4) PUT only src/SyncEngine.php: `gh api -X PUT repos/arwoxbx24/kint-b24/contents/src/SyncEngine.php -f message='refactor(sync): add billing lock helper in SyncEngine (80.20)' -f content="$(base64 -w0 /tmp/opencode/kint-b24-lego/src/SyncEngine.php)" -f sha=$SHA -f branch=codex/80-billing-lock`.
5) Verify compare `$MAIN...codex/80-billing-lock` lists exactly src/SyncEngine.php.
6) Open PR: `gh pr create --base main --head codex/80-billing-lock --title "refactor(sync): add billing lock helper (80.20)" --body "Atom 80.20: per-pair file lock with reentrancy and cleanup; no call sites changed yet; 1 file changed; php -l clean."`
7) Report `gh pr view <n> --json number,url,headRefOid,state` and `gh pr checks <n>` verbatim.

## Checks
1. Compare against $MAIN lists exactly 1 file src/SyncEngine.php.
2. PR number, URL, head SHA and check status verbatim.
3. $MAIN and Store path property check recorded.

## Prohibitions
No merge, no force push, no branch deletion, no local git changes, no main edits, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Store path property absent, extra file in compare, PR missing, or missing verbatim outputs.

## Roadmap
- [ ] Create branch from main and PUT SyncEngine.php
- [ ] Verify compare and open PR; report PR and checks
