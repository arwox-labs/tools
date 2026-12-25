# Atom 79.8: wait for CI on PR 612 and merge when green
id: 79.8

## Goal
Observe CI for PR #612, and only if every check on its head SHA is successful, merge PR #612 into main with an allowed method; otherwise report failure output and do not merge.

## Allowed files
GitHub PR #612 and main ref only. No local repo edits, no branch deletion, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `gh pr view 612 --json number,state,headRefOid,url`.
2) Observe checks to completion: `gh pr checks 612 --watch --interval 10` (cap wait within command timeout; capture exit code). If pending persists, report and stop.
3) If any check is failed, run `gh run view <run-id> --log-failed` for failed jobs (or `gh pr checks 612` output), record verbatim failure lines, do NOT merge, and return failure.
4) If all checks successful: read allowed merge methods `gh api repos/arwoxbx24/kint-b24 --jq '{merge:.allow_merge_commit,squash:.allow_squash_merge,rebase:.allow_rebase_merge}'`; pick an allowed method (prefer merge commit if true, else squash). Merge exactly with head SHA: `gh pr merge 612 <method> --match-head-commit <headRefOid> --delete-branch`. Capture output.
5) Verify PR state MERGED and report new main SHA `gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha` verbatim.

## Checks
1. Check results for PR #612 head SHA reported verbatim.
2. Merge output with match-head-commit and allowed method; state MERGED recorded.
3. New main SHA reported verbatim.

## Prohibitions
No merge when any check failed or pending, no force push, no direct push to main, no local git changes, no branch deletion beyond gh pr merge flag, no secrets.

## Fail condition
Merged while checks not successful, head SHA mismatch, extra PR, or missing outputs.

## Roadmap
- [ ] Observe PR #612 checks and capture statuses
- [ ] Merge only if green and report main SHA
