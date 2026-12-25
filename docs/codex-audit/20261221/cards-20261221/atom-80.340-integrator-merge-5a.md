# Atom 80.340: attach REVIEW and merge 5a PR

## Goal
Integrator: after reviewer 80.339 PASS, append verbatim REVIEW line to 5a PR body, confirm CI green on exact head, merge allowed method --match-head-commit <head> --delete-branch, print new main SHA and PR state.

## Allowed files
GitHub PR branch codex/80.5a-payment-enum3; artifacts 10-reviewer-atom-80.339*.md, 09-integrator-atom-80.338*.md.

## Contract
1) Read 80.339; accept REVIEW line matching 'REVIEW:? sha=<head from 80.338> verdict=PASS rc=0'; verify PR OPEN/head/base. 2) Append verbatim REVIEW line via gh pr edit --body-file -; quote body line. 3) gh pr checks <n> pass; merge allowed method --match-head-commit <head> --delete-branch. 4) Print new main SHA and PR state. PASS/FAIL.

## Checks
Evidence quoted, PASS/FAIL on last line alone.

## Prohibitions
No force, no secrets, no tests, no other files/PRs.

## Fail condition
Contract not met or missing evidence.

## Roadmap
- [ ] Perform step
- [ ] Quote evidence and PASS/FAIL
