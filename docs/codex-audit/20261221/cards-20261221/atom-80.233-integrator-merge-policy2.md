# Atom 80.233: attach REVIEW and merge allowlist policy PR

## Goal
Integrator: after reviewer 80.232 PASS, append exact REVIEW line to allowlist PR body, confirm CI green on exact head, merge allowed method --match-head-commit <head> --delete-branch, print new main SHA and PR state.

## Allowed files
GitHub PR branch codex/80-policy-allowlist (arwoxbx24/kint-b24); read artifacts 10-reviewer-atom-80.232*.md, 09-integrator-atom-80.231*.md. No local edits/other PRs/tests/secrets.

## Contract
1) Read 80.232; require exact REVIEW line sha=<head from 80.231> verdict=PASS rc=0; verify PR OPEN/head/base.
2) Append REVIEW line; quote body line.
3) gh pr checks pass; merge with allowed method --match-head-commit <head> --delete-branch.
4) Print new main SHA and PR state/mergeCommit. PASS/FAIL.

## Checks
REVIEW quoted; MERGED; new main SHA; PASS/FAIL.

## Prohibitions
No force, no other deletion/PRs/files, no tests/secrets.

## Fail condition
Reviewer FAIL, CI red, merge error.

## Roadmap
- [ ] Verify reviewer line and PR
- [ ] Append body, merge, print SHA
