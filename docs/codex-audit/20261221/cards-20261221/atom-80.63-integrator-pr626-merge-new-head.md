# Atom 80.63: append review verdict to PR 626 body (new head) and merge on green CI

## Goal
After reviewer PASS for PR #626 at head 5fa9efd80aa9117d481af63804bbfe6a12158d9e, append the verbatim verdict line to the PR body and merge only if CI is green on that exact head; report new main SHA.

## Allowed files
GitHub PR #626 (body edit allowed) and main ref only. No local repo edits, no other branches, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Read /root/workspaces/tools/docs/codex-audit/20261221/10-reviewer-atom-80.62-reviewer-pr626-offline-new.md; require `REVIEW: sha=5fa9efd80aa9117d481af63804bbfe6a12158d9e verdict=PASS rc=0`. Else stop and report verbatim.
2) `gh pr view 626 --json number,state,headRefOid,baseRefOid,url,body`; head must equal 5fa9efd80aa9117d481af63804bbfe6a12158d9e.
3) Append to current body exactly: `\n\nREVIEW: sha=5fa9efd80aa9117d481af63804bbfe6a12158d9e verdict=PASS rc=0` via `gh pr edit 626 --body ...`.
4) `gh pr checks 626` test pass on that head (use `--watch --interval 10` if pending).
5) Read allowed methods `gh api repos/arwoxbx24/kint-b24 --jq '{merge:.allow_merge_commit,squash:.allow_squash_merge,rebase:.allow_rebase_merge}'`.
6) `gh pr merge 626 --repo arwoxbx24/kint-b24 <allowed> --match-head-commit 5fa9efd80aa9117d481af63804bbfe6a12158d9e --delete-branch`.
7) Report `gh pr view 626 --json state,mergeCommit,mergedAt` and `gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha` verbatim.

## Checks
1. Review artifact PASS line quoted.
2. Updated body line quoted.
3. CI pass output and new main SHA verbatim.

## Prohibitions
No merge on FAIL/missing verdict or wrong SHA, no force push, no local git changes, no tests created/modified/run, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Merged without PASS line, wrong SHA, non-green CI, or missing outputs.

## Roadmap
- [ ] Quote verdict, append to PR body
- [ ] Verify green CI, merge with match-head-commit, report main SHA
