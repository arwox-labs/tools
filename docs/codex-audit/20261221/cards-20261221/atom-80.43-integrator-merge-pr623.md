# Atom 80.43: verify CI and merge PR 623
id: 80.43

## Goal
Verify CI on PR #623 head SHA 2d73d25f0deb0bea12c1c466c4458589bb919528 and only if all checks succeed, merge PR #623 into main with an allowed method; report new main SHA verbatim.

## Allowed files
GitHub PR #623 and main ref only. No local repo edits, no branch deletion beyond merge flag, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `gh pr view 623 --json number,state,headRefOid,url` and `gh pr checks 623` (use `--watch --interval 10` if pending).
2) If already MERGED report state and main SHA; no duplicate merge.
3) If any check fails, print failed lines via `gh run view <id> --log-failed` verbatim and do NOT merge.
4) Read allowed methods via `gh api repos/arwoxbx24/kint-b24 --jq '{merge:.allow_merge_commit,squash:.allow_squash_merge,rebase:.allow_rebase_merge}'`.
5) Merge: `gh pr merge 623 --repo arwoxbx24/kint-b24 <allowed-method> --match-head-commit 2d73d25f0deb0bea12c1c466c4458589bb919528 --delete-branch`.
6) Report state MERGED and `gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha` verbatim.

## Checks
1. CI status on head SHA reported verbatim.
2. Merge output/state recorded.
3. New main SHA reported verbatim.

## Prohibitions
No merge if not green, no duplicate merge, no force push, no direct push, no local git changes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Merged when not green, head mismatch, or missing outputs.

## Roadmap
- [ ] Verify PR #623 checks green
- [ ] Merge with match-head-commit and report main SHA
