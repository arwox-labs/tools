# Atom 80.45: verify CI and merge PR 624
id: 80.45

## Goal
Verify CI on PR #624 head SHA 49fa15846c260a0f2fd7ce56c95bed696395edf9 and only if all checks succeed, merge PR #624 into main with an allowed method; report new main SHA verbatim.

## Allowed files
GitHub PR #624 and main ref only. No local repo edits, no branch deletion beyond merge flag, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `gh pr view 624 --json number,state,headRefOid,url` and `gh pr checks 624` (use `--watch --interval 10` if pending).
2) If already MERGED report state and main SHA; no duplicate merge.
3) If any check fails, print failed lines via `gh run view <id> --log-failed` verbatim and do NOT merge.
4) Read allowed methods via `gh api repos/arwoxbx24/kint-b24 --jq '{merge:.allow_merge_commit,squash:.allow_squash_merge,rebase:.allow_rebase_merge}'`.
5) Merge: `gh pr merge 624 --repo arwoxbx24/kint-b24 <allowed-method> --match-head-commit 49fa15846c260a0f2fd7ce56c95bed696395edf9 --delete-branch`.
6) Report state MERGED and `gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha` verbatim.

## Checks
1. CI status on head SHA reported verbatim.
2. Merge output/state recorded.
3) New main SHA reported verbatim.

## Prohibitions
No merge if not green, no duplicate merge, no force push, no direct push, no local git changes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Merged when not green, head mismatch, or missing outputs.

## Roadmap
- [ ] Verify PR #624 checks green
- [ ] Merge with match-head-commit and report main SHA
