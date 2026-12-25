# Atom 80.197: attach REVIEW line and merge policy fix PR

## Goal
Integrator: after reviewer 80.196 PASS, append exact REVIEW line to policy PR body, confirm CI green on exact head, merge with allowed method --match-head-commit <head> --delete-branch, print new main SHA and PR state.

## Allowed files
GitHub PR from branch codex/80-policy-git-grep (arwoxbx24/kint-b24); read artifacts 10-reviewer-atom-80.196*.md, 09-integrator-atom-80.195*.md. No local edits, no other PRs/files, no secrets, no tests.

## Contract
1) Read 80.196; require exact REVIEW line sha=<head from 80.195> verdict=PASS rc=0; verify PR OPEN, head, base=298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67.
2) Append REVIEW line via gh pr edit --body-file -; re-read and quote.
3) gh pr checks <n> test pass.
4) Read allowed merge methods; merge --<allowed> --match-head-commit <head> --delete-branch.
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
