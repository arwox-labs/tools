# Atom 80.237: attach REVIEW and merge 80.89 PR #635

## Goal
Integrator: after reviewer 80.236 PASS, append exact REVIEW line to PR #635 body, confirm CI green on exact head e8c3f70778b78086a2ed433ec0c4dbc9f513eed6, merge allowed method --match-head-commit <head> --delete-branch, print new main SHA and PR state.

## Allowed files
GitHub PR #635 branch codex/80.89-transfer2 (arwoxbx24/kint-b24); read artifacts 10-reviewer-atom-80.236*.md, 09-integrator-atom-80.235*.md. No local edits/other PRs/tests/secrets.

## Contract
1) Read 80.236; require exact REVIEW line sha=e8c3f70778b78086a2ed433ec0c4dbc9f513eed6 verdict=PASS rc=0; verify PR OPEN/head/base.
2) Append REVIEW line via gh pr edit --body-file -; re-read and quote.
3) gh pr checks 635 pass; read allowed merge methods; merge --<allowed> --match-head-commit e8c3f70778b78086a2ed433ec0c4dbc9f513eed6 --delete-branch.
4) Print new main SHA and PR state/mergeCommit. PASS/FAIL.

## Checks
REVIEW quoted; MERGED; new main SHA; PASS/FAIL.

## Prohibitions
No force, no other deletion/PRs/files, no tests/secrets.

## Fail condition
Reviewer FAIL, CI red, sha mismatch, merge error.

## Roadmap
- [ ] Verify reviewer line and PR
- [ ] Append body, merge, print SHA
