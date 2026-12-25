# Atom 80.56: append review verdict to PR 625 body and merge on green CI

## Goal
After reviewer PASS for PR #625 at head 9fb8728ba51b27a0c8eb5524f30e8211b354113c, append the verbatim review verdict line to the PR body and merge PR #625 into main only if CI is green on that exact head; report new main SHA.

## Allowed files
GitHub PR #625 (body edit allowed) and main ref only. No local repo edits, no other branches, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Read review artifact /root/workspaces/tools/docs/codex-audit/20261221/10-reviewer-atom-80.55-reviewer-pr625-offline-new.md; require a line `REVIEW: sha=9fb8728ba51b27a0c8eb5524f30e8211b354113c verdict=PASS rc=0`. If absent or FAIL, stop and report verbatim.
2) Record `gh pr view 625 --json number,state,headRefOid,baseRefOid,url,body`; head must equal 9fb8728ba51b27a0c8eb5524f30e8211b354113c.
3) Update body via `gh pr edit 625 --body "<original body>\n\nREVIEW: sha=9fb8728ba51b27a0c8eb5524f30e8211b354113c verdict=PASS rc=0"` (keep original text exactly).
4) `gh pr checks 625` must show test pass on that head; wait with `--watch --interval 10` if pending.
5) Read allowed methods `gh api repos/arwoxbx24/kint-b24 --jq '{merge:.allow_merge_commit,squash:.allow_squash_merge,rebase:.allow_rebase_merge}'`.
6) Merge with allowed method: `gh pr merge 625 --repo arwoxbx24/kint-b24 <method> --match-head-commit 9fb8728ba51b27a0c8eb5524f30e8211b354113c --delete-branch`.
7) Report `gh pr view 625 --json state,mergedAt,mergeCommit` and `gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha` verbatim.

## Checks
1. Review artifact PASS line quoted verbatim.
2. PR body updated line quoted.
3. CI pass output and new main SHA verbatim.

## Prohibitions
No merge on FAIL/missing verdict, no merge on wrong SHA, no force push, no local git changes, no tests created/modified/run, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Merged without PASS line, wrong SHA, non-green CI, or missing outputs.

## Roadmap
- [ ] Quote review verdict and append to PR body
- [ ] Verify green CI on head, merge with match-head-commit, report main SHA
