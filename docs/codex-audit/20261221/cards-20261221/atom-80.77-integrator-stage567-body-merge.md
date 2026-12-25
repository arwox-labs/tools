# Atom 80.77: append review verdict and merge stage567 PR on green CI

## Goal
Using artifacts of atoms 80.75 (snapshot) and 80.76 (review), append the PASS verdict line to the PR body and merge the PR only if CI is green on that exact head SHA; report new main SHA.

## Allowed files
GitHub PR created by 80.75 (body edit allowed) and main ref only. No local repo edits, no other branches, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Read snapshot /root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.75-integrator-stage567-pr.md to get PR number, head SHA, base/main SHA.
2) Read review /root/workspaces/tools/docs/codex-audit/20261221/10-reviewer-atom-80.76-reviewer-stage567-offline.md; require a line `REVIEW: sha=<head> verdict=PASS rc=0` with the exact head from the snapshot. If absent/FAIL or SHA differs, stop and report verbatim.
3) `gh pr view <n> --json number,state,headRefOid,baseRefOid,url,body`; head must equal the reviewed SHA, baseRefOid must equal expected main.
4) Append to original body exactly `\n\nREVIEW: sha=<head> verdict=PASS rc=0` via `gh pr edit <n> --body ...`.
5) `gh pr checks <n>` must show test pass on that head (`--watch --interval 10` if pending).
6) Read allowed methods `gh api repos/arwoxbx24/kint-b24 --jq '{merge:.allow_merge_commit,squash:.allow_squash_merge,rebase:.allow_rebase_merge}'`.
7) `gh pr merge <n> --repo arwoxbx24/kint-b24 <allowed> --match-head-commit <head> --delete-branch`.
8) Report `gh pr view <n> --json state,mergeCommit,mergedAt` and `gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha` verbatim.

## Checks
1. Review artifact PASS line quoted verbatim.
2. Updated body line quoted.
3. CI pass output and new main SHA verbatim.

## Prohibitions
No merge on FAIL/missing verdict/wrong SHA, no force push, no local git changes, no tests created/modified/run, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Merged without PASS line, wrong SHA, non-green CI, or missing outputs.

## Roadmap
- [ ] Quote verdict and append to PR body
- [ ] Verify green CI, merge with match-head-commit, report main SHA
