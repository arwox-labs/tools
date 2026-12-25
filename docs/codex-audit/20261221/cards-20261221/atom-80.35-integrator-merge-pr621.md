# Atom 80.35: verify CI and merge PR 621
id: 80.35

## Goal
Verify CI on PR #621 head SHA f536a0810e54d6a986a0d91f9e31ede443044679 and only if all checks succeed, merge PR #621 into main with an allowed method; report new main SHA verbatim.

## Allowed files
GitHub PR #621 and main ref only. No local repo edits, no branch deletion beyond merge flag, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `gh pr view 621 --json number,state,headRefOid,url` and `gh pr checks 621` (use `--watch --interval 10` if pending).
2) If any check fails, print failed lines via `gh run view <id> --log-failed` verbatim and do NOT merge.
3) Read allowed methods via `gh api repos/arwoxbx24/kint-b24 --jq '{merge:.allow_merge_commit,squash:.allow_squash_merge,rebase:.allow_rebase_merge}'`.
4) Merge: `gh pr merge 621 --repo arwoxbx24/kint-b24 <allowed-method> --match-head-commit f536a0810e54d6a986a0d91f9e31ede443044679 --delete-branch`.
5) Report state MERGED and `gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha` verbatim.

## Checks
1. CI status on head SHA reported verbatim.
2. Merge output/state recorded.
3. New main SHA reported verbatim.

## Prohibitions
No merge if not green, no force push, no direct push, no local git changes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Merged when not green, head mismatch, or missing outputs.

## Roadmap
- [ ] Verify PR #621 checks green
- [ ] Merge with match-head-commit and report main SHA
