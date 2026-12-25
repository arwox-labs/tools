# Atom 80.318: attach REVIEW and merge 5a v3 PR

## Goal
Integrator: after reviewer 80.317 PASS, append exact REVIEW line to 5a PR body, confirm CI green on exact head, merge allowed method --match-head-commit <head> --delete-branch, print new main SHA and PR state.

## Allowed files
GitHub PR branch codex/80.5a-payment-enum2 (arwoxbx24/kint-b24); artifacts 10-reviewer-atom-80.317*.md, 09-integrator-atom-80.316*.md. No local edits/other PRs/tests/secrets.

## Contract
1) Read 80.317; accept REVIEW line matching `REVIEW:? sha=... verdict=PASS rc=0` (colon after REVIEW optional) with sha=<head from 80.316> verdict=PASS rc=0; verify PR OPEN/head/base.
2) Append REVIEW line via gh pr edit --body-file -; quote body line.
3) gh pr checks <n> pass; merge allowed method --match-head-commit <head> --delete-branch.
4) Print new main SHA and PR state. PASS/FAIL.

## Checks
REVIEW quoted; MERGED; new main SHA; PASS/FAIL.

## Prohibitions
No force, no other deletion/PRs/files, no tests/secrets.

## Fail condition
Reviewer FAIL, CI red, sha mismatch, merge error.

## Roadmap
- [ ] Verify reviewer line and PR
- [ ] Append body, merge, print SHA
