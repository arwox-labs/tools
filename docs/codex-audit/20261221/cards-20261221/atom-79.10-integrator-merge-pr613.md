# Atom 79.10: wait for CI on PR 613 and merge when green
id: 79.10

## Goal
Observe CI for PR #613, and only if every check on head SHA is successful, merge PR #613 into main with an allowed method; otherwise report failure output and do not merge.

## Allowed files
GitHub PR #613 and main ref only. No local repo edits, no branch deletion beyond merge flag, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `gh pr view 613 --json number,state,headRefOid,url`.
2) Observe checks to completion: `gh pr checks 613 --watch --interval 10`; capture exit code. If pending persists, report and stop without merge.
3) If any check failed, get failure log `gh run view <run-id> --log-failed` (or checks output), report verbatim failed lines, and do NOT merge.
4) If all checks successful: `gh api repos/arwoxbx24/kint-b24 --jq '{merge:.allow_merge_commit,squash:.allow_squash_merge,rebase:.allow_rebase_merge}'`; choose allowed method (merge if true, else squash). Run `gh pr merge 613 --repo arwoxbx24/kint-b24 <method> --match-head-commit <headRefOid> --delete-branch` and capture output.
5) Verify state MERGED and report new `gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha` verbatim.

## Checks
1. CI result for PR #613 head SHA reported verbatim.
2. Merge command with match-head-commit and allowed method reported; state MERGED.
3. New main SHA reported verbatim.

## Prohibitions
No merge if checks failed or pending, no force push, no direct push, no local git changes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Merged while not green, head mismatch, or missing verbatim outputs.

## Roadmap
- [ ] Observe PR #613 checks and capture statuses
- [ ] Merge only if green and report new main SHA
