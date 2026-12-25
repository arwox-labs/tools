# Atom 80.336: attach REVIEW and merge 4i PR

## Goal
Integrator: after reviewer 80.335 PASS, append verbatim REVIEW line to 4i PR body, confirm CI green on exact head, merge allowed method --match-head-commit <head> --delete-branch, print new main SHA and PR state.

## Allowed files
GitHub PR branch codex/80.4i-payment-reconcile2; artifacts 10-reviewer-atom-80.335*.md, 09-integrator-atom-80.334*.md.

## Contract
1) Read 80.335; accept REVIEW line matching 'REVIEW:? sha=<head from 80.334> verdict=PASS rc=0'; verify PR OPEN/head/base. 2) Append verbatim REVIEW line via gh pr edit --body-file -; quote body line. 3) gh pr checks <n> pass; merge allowed method --match-head-commit <head> --delete-branch. 4) Print new main SHA and PR state. PASS/FAIL.

## Checks
Evidence quoted, PASS/FAIL on last line alone.

## Prohibitions
No force, no secrets, no tests, no other files/PRs.

## Fail condition
Contract not met or missing evidence.

## Roadmap
- [ ] Perform step
- [ ] Quote evidence and PASS/FAIL
