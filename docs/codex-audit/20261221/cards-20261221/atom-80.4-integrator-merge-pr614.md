# Atom 80.4: wait for CI on PR 614 and merge when green
id: 80.4

## Goal
Observe CI for PR #614 and only if every check on head SHA is successful, merge PR #614 into main with an allowed method; otherwise report failure and do not merge.

## Allowed files
GitHub PR #614 and main ref only. No local repo edits, no branch deletion beyond merge flag, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `gh pr view 614 --json number,state,headRefOid,url`.
2) Observe checks `gh pr checks 614 --watch --interval 10`; capture exit code. If still pending, report and stop.
3) On failed check get `gh run view <run-id> --log-failed`, report failed lines verbatim, do NOT merge.
4) On green: read allowed methods `gh api repos/arwoxbx24/kint-b24 --jq '{merge:.allow_merge_commit,squash:.allow_squash_merge,rebase:.allow_rebase_merge}'`; run `gh pr merge 614 --repo arwoxbx24/kint-b24 <allowed-method> --match-head-commit <headRefOid> --delete-branch`; capture output.
5) Report state MERGED and `gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha` verbatim.

## Checks
1. CI result for PR #614 head SHA reported verbatim.
2. Merge command with match-head-commit and allowed method; MERGED recorded.
3. New main SHA reported verbatim.

## Prohibitions
No merge unless green, no force push, no direct push, no local git changes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Merged not green, head mismatch, or missing verbatim outputs.

## Roadmap
- [ ] Observe PR #614 checks
- [ ] Merge only if green and report new main SHA
