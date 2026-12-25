# Atom 80.267: close superseded PR #632

## Goal
Integrator: close open PR #632 in arwoxbx24/kint-b24 as superseded by merged PR #635 (same 80.89 change). No branch deletion, no merge.

## Allowed files
GitHub PR #632 (arwoxbx24/kint-b24) only. No local edits, no other PRs/files, no tests/secrets.

## Contract
1) `gh pr view 632 --repo arwoxbx24/kint-b24 --json number,state,headRefName,title`.
2) `gh pr close 632 --repo arwoxbx24/kint-b24 --comment "Superseded by merged PR #635 (atoms 80.89 transfer on new main)."`.
3) Quote resulting state and merged PR #635 state. PASS/FAIL.

## Checks
PR #632 CLOSED; evidence quoted; PASS/FAIL.

## Prohibitions
No merge, no branch deletion, no other PRs, no secrets.

## Fail condition
Command error or state not CLOSED.

## Roadmap
- [ ] Check PR #632 state
- [ ] Close with comment and quote state
