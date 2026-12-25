# Atom 80.18: open PR for Store canonical path property
id: 80.18

## Goal
Create branch codex/80-store-path from current main, update only src/Store.php with the clone version adding readonly path property, and open a PR to main; do not merge.

## Allowed files
Remote GitHub branch codex/80-store-path and PR; read /tmp/opencode/kint-b24-lego/src/Store.php. No local repo edits, no main tree, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `MAIN=$(gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha)`.
2) Create ref `codex/80-store-path` at $MAIN via `gh api repos/arwoxbx24/kint-b24/git/refs -f ref=refs/heads/codex/80-store-path -f sha=$MAIN` (if exists, reuse only if head is $MAIN).
3) Read blob SHA `SHA=$(gh api repos/arwoxbx24/kint-b24/contents/src/Store.php?ref=codex/80-store-path --jq .sha)`.
4) PUT only src/Store.php: `gh api -X PUT repos/arwoxbx24/kint-b24/contents/src/Store.php -f message='refactor(sync): expose canonical Store path (80.17)' -f content="$(base64 -w0 /tmp/opencode/kint-b24-lego/src/Store.php)" -f sha=$SHA -f branch=codex/80-store-path`.
5) Verify compare `$MAIN...codex/80-store-path` lists exactly src/Store.php.
6) Open PR: `gh pr create --base main --head codex/80-store-path --title "refactor(sync): expose canonical Store path (80.17)" --body "Atom 80.17: readonly canonical path property for billing lock; 1 file changed; php -l clean."`
7) Report `gh pr view <n> --json number,url,headRefOid,state` and `gh pr checks <n>` verbatim.

## Checks
1. Compare against $MAIN lists exactly 1 file src/Store.php.
2. PR number, URL, head SHA and check status verbatim.
3. $MAIN recorded.

## Prohibitions
No merge, no force push, no branch deletion, no local git changes, no main edits, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Extra file in compare, PR missing, or missing verbatim outputs.

## Roadmap
- [ ] Create branch from main and PUT Store.php
- [ ] Verify compare and open PR; report PR and checks
