# Atom 80.14: open PR for SyncEngine invoicedTotalFromRows caller
id: 80.14

## Goal
Create branch codex/80-invoiced-caller from current main, update only src/SyncEngine.php with the clone version replacing the inline invoice total loop by FieldMapper::invoicedTotalFromRows($valid) ?? 0.0, and open a PR to main; do not merge.

## Allowed files
Remote GitHub branch codex/80-invoiced-caller and PR; read /tmp/opencode/kint-b24-lego/src/SyncEngine.php. No local repo edits, no main tree, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `MAIN=$(gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha)`.
2) Create ref `codex/80-invoiced-caller` at $MAIN: `gh api repos/arwoxbx24/kint-b24/git/refs -f ref=refs/heads/codex/80-invoiced-caller -f sha=$MAIN` (if exists, report and reuse only if head is $MAIN).
3) Read blob SHA `SHA=$(gh api repos/arwoxbx24/kint-b24/contents/src/SyncEngine.php?ref=codex/80-invoiced-caller --jq .sha)`.
4) PUT only src/SyncEngine.php: `gh api -X PUT repos/arwoxbx24/kint-b24/contents/src/SyncEngine.php -f message='refactor(sync): use invoicedTotalFromRows in invoice path (80.13)' -f content="$(base64 -w0 /tmp/opencode/kint-b24-lego/src/SyncEngine.php)" -f sha=$SHA -f branch=codex/80-invoiced-caller`.
5) Verify `gh api repos/arwoxbx24/kint-b24/compare/$MAIN...codex/80-invoiced-caller --jq '.files[].filename'` prints exactly src/SyncEngine.php.
6) Open PR: `gh pr create --base main --head codex/80-invoiced-caller --title "refactor(sync): use invoicedTotalFromRows in invoice path (80.13)" --body "Atom 80.13: processInvoicesForBooking delegates total sum to helper; 1 file changed; php -l clean."`
7) Report `gh pr view <n> --json number,url,headRefOid,state` and `gh pr checks <n>` verbatim.

## Checks
1. Compare against $MAIN lists exactly 1 file src/SyncEngine.php.
2. PR number, URL, head SHA and check status verbatim.
3. $MAIN recorded.

## Prohibitions
No merge, no force push, no branch deletion, no local git changes, no main edits, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Extra file in compare, PR missing, or missing verbatim outputs.

## Roadmap
- [ ] Create branch from main and PUT SyncEngine.php
- [ ] Verify compare and open PR; report PR and checks
