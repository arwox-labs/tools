# Atom 80.61: update PR 626 with P1 fix, wait CI and capture review snapshot

## Goal
Append the atom 80.60 P1 fix to PR #626 branch codex/80-payment-projection by PUTting only src/SyncEngine.php from clone, wait CI on the new head SHA, and print the full immutable snapshot for offline §83 review.

## Allowed files
Remote GitHub branch codex/80-payment-projection, PR #626; read /tmp/opencode/kint-b24-lego/src/SyncEngine.php. No local repo edits, no main tree, no merge, no PR body edit, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `gh pr view 626 --json number,state,headRefOid,baseRefOid,body`.
2) GET `gh api repos/arwoxbx24/kint-b24/contents/src/SyncEngine.php?ref=codex/80-payment-projection --jq .sha`.
3) PUT clone file with message "fix(sync): snapshot-aware payment skip and pending invoice precedence (80.60)".
4) Record new `gh pr view 626 --json number,state,headRefOid,baseRefOid,url,body` and `gh pr checks 626 --watch --interval 10`; print `gh pr checks 626` verbatim.
5) Print compare `gh api repos/arwoxbx24/kint-b24/compare/89b79d332e9a7808a0a9b7a9def1a794fec160a2...<newHead> --jq '{files:[.files[]|{filename,status,additions,deletions,changes}]}'`; require 1 file src/SyncEngine.php and additions+deletions <=80.
6) Print `gh api .../contents/src/SyncEngine.php?ref=<newHead> --jq .content | base64 -d | sha256sum` and `sha256sum /tmp/opencode/kint-b24-lego/src/SyncEngine.php`; state equality.
7) Print full `gh pr diff 626` verbatim and `gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha`.
8) Do not merge or edit PR body.

## Checks
1. New head SHA, state OPEN, CI pass verbatim.
2. Compare 1 file and <=80 changed lines; hashes match stated.
3. Full diff and main SHA printed.

## Prohibitions
No merge, no PR body edit, no force push, no branch delete, no local git changes, no other files, no tests created/modified/run, no DB/PM2/Bitrix24, no secrets.

## Fail condition
CI failed/timeout, extra file, >80 lines, hash mismatch, or missing outputs.

## Roadmap
- [ ] PUT fixed SyncEngine.php, wait CI on new head
- [ ] Print snapshot: checks, compare, hashes, full diff, main SHA
