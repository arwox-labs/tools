# Atom 80.40: retry verify CI and merge PR 621 after lock busy
id: 80.40
round: 2 (prior atom 80.35 hit role lock busy: "lock wait (pid 820863) / lock busy")

## Goal
Check current state of PR #621 and merge it into main only if OPEN and CI is green on its head SHA; if already MERGED just report the state and current main SHA; report all evidence verbatim.

## Allowed files
GitHub PR #621 and main ref only. No local repo edits, no branch deletion beyond merge flag, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `gh pr view 621 --json number,state,headRefOid,url` and `gh pr checks 621`.
2) If state is MERGED: report state, merge commit SHA if available, and `gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha`; stop (no duplicate merge).
3) If OPEN and any check failed: print `gh run view <id> --log-failed` verbatim, do NOT merge.
4) If OPEN and checks pending: wait `gh pr checks 621 --watch --interval 10`.
5) If OPEN and all checks pass: read allowed methods via `gh api repos/arwoxbx24/kint-b24 --jq '{merge:.allow_merge_commit,squash:.allow_squash_merge,rebase:.allow_rebase_merge}'`; merge `gh pr merge 621 --repo arwoxbx24/kint-b24 <allowed-method> --match-head-commit <current headRefOid> --delete-branch`; report state MERGED and new main SHA.
6) If the role lock is busy again, report the exact lock line and stop without edits.

## Checks
1. Current PR #621 state and head SHA reported verbatim.
2. CI status on head SHA verbatim.
3. Merge result (or already-merged state) and main SHA verbatim.

## Prohibitions
No merge unless OPEN and green, no duplicate merge when already MERGED, no force push, no direct push, no local git changes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Merged while not green, wrong head SHA, duplicate action, or missing outputs.

## Roadmap
- [ ] Check PR #621 state and CI on head SHA
- [ ] Merge only if OPEN+green or report already MERGED with main SHA
