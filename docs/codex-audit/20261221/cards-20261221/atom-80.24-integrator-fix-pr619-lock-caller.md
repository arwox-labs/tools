# Atom 80.24: update PR 619 branch with syncInvoices lock caller
id: 80.24

## Goal
Append a commit to existing branch codex/80-billing-lock updating only src/SyncEngine.php with the clone version now wrapping syncInvoices() in withBillingLock(); keep PR #619 open and report new head SHA and checks.

## Allowed files
Remote GitHub branch codex/80-billing-lock and PR #619 update; read /tmp/opencode/kint-b24-lego/src/SyncEngine.php. No local repo edits, no main tree, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `gh pr view 619 --json number,state,headRefOid,url` (must be OPEN) and base main SHA via API.
2) Get current branch blob `SHA=$(gh api 'repos/arwoxbx24/kint-b24/contents/src/SyncEngine.php?ref=codex/80-billing-lock' --jq .sha)`.
3) PUT updated file to branch codex/80-billing-lock: `gh api -X PUT repos/arwoxbx24/kint-b24/contents/src/SyncEngine.php -f message='fix(sync): call withBillingLock in syncInvoices (80.23)' -f content="$(base64 -w0 /tmp/opencode/kint-b24-lego/src/SyncEngine.php)" -f sha=$SHA -f branch=codex/80-billing-lock` (use stdin/file for large body if needed).
4) Verify compare main...codex/80-billing-lock lists exactly src/SyncEngine.php; verify PR head SHA changed and state OPEN.
5) Report `gh pr view 619 --json number,url,headRefOid,state` and `gh pr checks 619` verbatim.

## Checks
1. Compare against main lists exactly 1 file src/SyncEngine.php.
2. New PR head SHA and state OPEN recorded; checks reported verbatim.
3. Existing PR #619 reuse recorded (no new PR).

## Prohibitions
No merge, no force push, no branch deletion, no local git changes, no main edits, no DB/PM2/Bitrix24, no secrets.

## Fail condition
PR not OPEN, extra file in compare, push failure, or missing verbatim outputs.

## Roadmap
- [ ] Update existing PR #619 branch with syncInvoices lock wrapper
- [ ] Verify compare and report new head/checks
