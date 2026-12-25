# Atom 80.365: attach REVIEW and merge fixed 5d PR #649

## Goal
Integrator: append verbatim REVIEW line from 80.364 to PR #649 body, confirm CI green on exact head, merge allowed method --match-head-commit <head> --delete-branch, print new main SHA. PASS/FAIL.

## Allowed files
GitHub PR #649 branch codex/80.5d-status-owner2; artifacts 10-reviewer-atom-80.364*.md, 09-integrator-atom-80.361*.md.

## Contract
1) Require REVIEW matching 'REVIEW:? sha=<head> verdict=PASS rc=0' and PR OPEN/head/base.
2) Append line via gh pr edit --body-file -; quote it.
3) gh pr checks pass; merge allowed method --match-head-commit <head> --delete-branch.
4) Print new main SHA. PASS/FAIL.

## Checks
REVIEW quoted, MERGED, new main SHA; PASS/FAIL.

## Prohibitions
No force, no other PRs/tests/secrets.

## Fail condition
Reviewer FAIL, CI red, sha mismatch, merge error.

## Roadmap
- [ ] Verify reviewer line
- [ ] Merge and print new main SHA
