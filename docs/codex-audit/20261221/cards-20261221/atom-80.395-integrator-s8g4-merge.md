# Atom 80.395: attach REVIEW and merge group 4 transfer PR

## Goal
Integrator: find the PR for branch codex/80.392-s8g4-searchdocs, append verbatim REVIEW line from 80.394 to PR body, confirm CI green on exact head, merge allowed method with --match-head-commit <head> --delete-branch, print new main SHA. PASS/FAIL.

## Allowed files
PR for branch codex/80.392-s8g4-searchdocs; artifacts 10-reviewer-atom-80.394*.md, 09-integrator-atom-80.393*.md.

## Contract
1) Require REVIEW matching 'REVIEW:? sha=<head> verdict=PASS rc=0' and PR OPEN/head/base.
2) Append line via gh pr edit --body-file -; quote it.
3) Merge allowed method --match-head-commit <head> --delete-branch; print new main SHA.
4) PASS/FAIL.

## Checks
REVIEW quoted, MERGED, main SHA; PASS/FAIL.

## Prohibitions
No force, no other PRs, no tests/secrets.

## Fail condition
Reviewer FAIL, CI red, sha mismatch, merge error.

## Roadmap
- [ ] Verify reviewer line
- [ ] Merge and print new main SHA
