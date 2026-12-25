# Atom 80.54: update PR 625 branch with P1 fix, wait CI and capture snapshot
id: 80.54

## Goal
Append the P1 fix (atom 80.53) to PR #625 branch codex/80-invoice-attempt by PUTting only src/SyncEngine.php from clone, wait for CI on the new head SHA and print a review-evidence snapshot; do not merge, do not edit PR body.

## Allowed files
Remote GitHub branch codex/80-invoice-attempt and PR #625; read /tmp/opencode/kint-b24-lego/src/SyncEngine.php. No local repo edits, no main tree, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record current PR `gh pr view 625 --json number,state,headRefOid,baseRefOid,body`.
2) Get branch blob SHA `gh api repos/arwoxbx24/kint-b24/contents/src/SyncEngine.php?ref=codex/80-invoice-attempt --jq .sha`.
3) PUT updated clone file to branch codex/80-invoice-attempt with message "fix(sync): require zero failures to record invoice attempt candidate (80.53)".
4) Record new `gh pr view 625 --json number,state,headRefOid,baseRefOid,url,body` (state OPEN) and wait `gh pr checks 625 --watch --interval 10`.
5) Capture verbatim: `gh pr checks 625`; compare `gh api repos/arwoxbx24/kint-b24/compare/<baseRefOid>...<newHeadRefOid> --jq '{files:[.files[]|{filename,status,additions,deletions,changes}]}'`; `gh api repos/arwoxbx24/kint-b24/contents/src/SyncEngine.php?ref=<newHeadRefOid> --jq .content | base64 -d | sha256sum`; `sha256sum /tmp/opencode/kint-b24-lego/src/SyncEngine.php`; `gh pr diff 625` full; `gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha`.
6) State hash equality and whether compare is exactly 1 file src/SyncEngine.php with additions+deletions <=80.
7) Do not merge, do not edit PR body.

## Checks
1. New head SHA, state, checks verbatim.
2. Compare numstat <=80 and hashes match stated.
3. Full diff and main SHA printed.

## Prohibitions
No merge, no PR edit, no force push, no branch delete, no local git changes, no other files, no DB/PM2/Bitrix24, no secrets.

## Fail condition
CI failed/pending after watch timeout, extra file, >80 lines, hash mismatch, or missing outputs.

## Roadmap
- [ ] PUT fixed SyncEngine.php and wait CI on new head
- [ ] Print snapshot: checks, compare, hashes, full diff, main SHA
