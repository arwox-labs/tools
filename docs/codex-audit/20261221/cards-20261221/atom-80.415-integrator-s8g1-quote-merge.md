# Atom 80.415: attach REVIEW and merge PR #653

## Goal
Integrator: PR #653, append verbatim REVIEW line from 80.414 to PR body, confirm CI green on exact head, merge allowed method with --match-head-commit <head> --delete-branch, print new main SHA. PASS/FAIL.

## Allowed files
PR #653; artifacts 10-reviewer-atom-80.414*.md, 09-integrator-atom-80.413*.md.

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
