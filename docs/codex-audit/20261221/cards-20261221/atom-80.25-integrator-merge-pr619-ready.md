# Atom 80.25: verify CI and merge PR 619
id: 80.25

## Goal
Verify PR #619 checks on current head `4d7d7590152a864689bc088c404f96ac0cb9f11b`, and only if green merge PR #619 into main with an allowed method; report new main SHA verbatim.

## Allowed files
GitHub PR #619 and main ref only. No local repo edits, no branch deletion beyond merge flag, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `gh pr view 619 --json number,state,headRefOid,url` and `gh pr checks 619` (must show successful test for head; if pending wait with `--watch --interval 10`; if failed report failed lines verbatim and do NOT merge).
2) Read allowed methods `gh api repos/arwoxbx24/kint-b24 --jq '{merge:.allow_merge_commit,squash:.allow_squash_merge,rebase:.allow_rebase_merge}'`; choose allowed method.
3) Run `gh pr merge 619 --repo arwoxbx24/kint-b24 <method> --match-head-commit <headRefOid> --delete-branch`; capture output.
4) Verify state MERGED and report `gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha` verbatim.

## Checks
1. Check result on PR #619 head SHA reported verbatim.
2. Merge output/state MERGED recorded.
3. New main SHA reported verbatim.

## Prohibitions
No merge if any check failed/pending, no force push, no direct push, no local git changes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Merged when not green, head mismatch, or missing outputs.

## Roadmap
- [ ] Verify PR #619 checks are green
- [ ] Merge with match-head-commit and report main SHA
