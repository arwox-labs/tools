# Atom 80.183: attach REVIEW line and merge fixed recalc PR

## Goal
Integrator: after reviewer 80.182 PASS, append exact REVIEW line to recalc PR body, confirm CI green on exact NEW head, merge with allowed method --match-head-commit <new head> --delete-branch, print new main SHA and PR state.

## Allowed files
GitHub PR from branch codex/80-recalc-marker (repo arwoxbx24/kint-b24); read artifacts 10-reviewer-atom-80.182*.md and 09-integrator-atom-80.181*.md. No local edits, no other PR/files, no tests, no secrets.

## Contract
1) Read 80.182; require exact REVIEW line sha=<new head from 80.181> verdict=PASS rc=0; verify PR OPEN, head=new head, base=0f3885f020fb3ebec1b1aae3ed74f2b20907219c.
2) Append REVIEW line to body via gh pr edit --body-file -; re-read and quote.
3) gh pr checks <n> test pass.
4) Read allowed merge methods; merge --<allowed> --match-head-commit <new head> --delete-branch.
5) Print new main SHA and gh pr view state/mergedAt/mergeCommit.

## Checks
REVIEW line quoted; CI pass; PR MERGED; new main SHA printed.

## Prohibitions
No force, no other deletion, no other PRs/files, no tests, no secrets.

## Fail condition
Reviewer FAIL, CI red, sha mismatch, merge error, missing outputs.

## Roadmap
- [ ] Verify reviewer line and PR state
- [ ] Append body, merge, print new main SHA
