# Atom 79.9: open PR switching SyncEngine caller to SearchText
id: 79.9

## Goal
Create branch codex/79-switch-caller from current main, replace only src/SyncEngine.php with the clone version that calls SearchText::normalize and deletes the old 5-line block, and open a PR to main; do not merge.

## Allowed files
Remote GitHub branch codex/79-switch-caller and PR; read /tmp/opencode/kint-b24-lego/src/SyncEngine.php. No local repo edits, no main tree, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `MAIN=$(gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha)` and verify `gh api repos/arwoxbx24/kint-b24/contents/src/SearchText.php?ref=main --jq .sha` succeeds (SearchText present).
2) Create ref `codex/79-switch-caller` at $MAIN: `gh api repos/arwoxbx24/kint-b24/git/refs -f ref=refs/heads/codex/79-switch-caller -f sha=$MAIN` (if exists, report and reuse only if head is $MAIN).
3) Get existing blob sha: `gh api repos/arwoxbx24/kint-b24/contents/src/SyncEngine.php?ref=codex/79-switch-caller --jq .sha`.
4) PUT only src/SyncEngine.php with clone content:
   `gh api -X PUT repos/arwoxbx24/kint-b24/contents/src/SyncEngine.php -f message='refactor(sync): call SearchText normalize from SyncEngine (79.2)' -f content="$(base64 -w0 /tmp/opencode/kint-b24-lego/src/SyncEngine.php)" -f sha=<blob> -f branch=codex/79-switch-caller`.
5) Verify `gh api repos/arwoxbx24/kint-b24/compare/$MAIN...codex/79-switch-caller --jq '.files[].filename'` prints exactly src/SyncEngine.php.
6) Open PR: `gh pr create --base main --head codex/79-switch-caller --title "refactor(sync): call SearchText::normalize (79.2)" --body "Atom 79.2: SyncEngine replaces inline normalization with SearchText::normalize and deletes old block; 1 product PHP file changed per policy."`
7) Report `gh pr view <n> --json number,url,headRefOid,state` and `gh pr checks <n>` verbatim.

## Checks
1. Compare against $MAIN lists exactly 1 file src/SyncEngine.php.
2. PR number, URL, head SHA and check statuses verbatim.
3. SearchText.php exists on main and $MAIN recorded.

## Prohibitions
No merge, no force push, no branch deletion, no local git changes, no main edits, no DB/PM2/Bitrix24, no secrets.

## Fail condition
SearchText missing on main, extra file in compare, PR missing, or missing verbatim outputs.

## Roadmap
- [ ] Create branch from main, verify SearchText, PUT SyncEngine.php
- [ ] Verify compare and open PR; report PR and checks
