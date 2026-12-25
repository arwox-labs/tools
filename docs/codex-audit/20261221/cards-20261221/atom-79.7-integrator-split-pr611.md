# Atom 79.7: close PR 611 and open PR for SearchText.php only
id: 79.7

## Goal
Close PR #611 as superseded and open one PR to main containing only src/SearchText.php from branch codex/79-searchtext; do not merge.

## Allowed files
Remote GitHub refs/heads/codex/79-searchtext and PR; read /tmp/opencode/kint-b24-lego/src/SearchText.php. No local repo edits, no main working tree, no DB/PM2/Bitrix24.

## Contract
1) Close PR #611: `gh pr close 611 --comment "Superseded: split into one-file PRs per bin/check.sh policy"`; capture output.
2) Read `MAIN=$(gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha)`; record it.
3) Create ref `codex/79-searchtext` at $MAIN via `gh api repos/arwoxbx24/kint-b24/git/refs -f ref=refs/heads/codex/79-searchtext -f sha=$MAIN` (if exists, report and reuse only if head is $MAIN).
4) Put only src/SearchText.php via contents API using content from clone: `gh api -X PUT repos/arwoxbx24/kint-b24/contents/src/SearchText.php -f message='refactor(sync): add SearchText normalize (79.1)' -f content="$(base64 -w0 /tmp/opencode/kint-b24-lego/src/SearchText.php)" -f branch=codex/79-searchtext`.
5) Verify `gh api repos/arwoxbx24/kint-b24/compare/$MAIN...codex/79-searchtext --jq '.files[].filename'` prints exactly src/SearchText.php.
6) Open PR: `gh pr create --base main --head codex/79-searchtext --title "refactor(sync): add SearchText normalize (79.1)" --body "Atom 79.1 only. Caller switch follows in separate PR per bin/check.sh one-product-PHP-file policy. php -l verified."` Report `gh pr view <n> --json number,url,headRefOid,state` and `gh pr checks <n>` verbatim.

## Checks
1. PR #611 state CLOSED recorded verbatim.
2. Main SHA unchanged; compare lists exactly 1 file src/SearchText.php.
3. New PR number, URL, head SHA and check status reported verbatim.

## Prohibitions
No merge, no force push, no branch deletion, no local git commit, no main tree edits, no DB/PM2/Bitrix24, no secrets.

## Fail condition
PR #611 still open, any other file in compare, PR missing, or missing verbatim outputs.

## Roadmap
- [ ] Close PR #611 and create branch with only src/SearchText.php
- [ ] Verify compare and open PR; report PR and checks
