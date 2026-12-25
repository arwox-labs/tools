# Atom 80.345: attach REVIEW and merge 4h PR #644

## Goal
Integrator: after reviewer 80.342 PASS, append the exact REVIEW line to PR #644 body, confirm CI green on exact head, merge allowed method --match-head-commit <head> --delete-branch, print new main SHA and PR state.

## Allowed files
GitHub PR #644 branch codex/80.4h-payment-attempt2 (arwoxbx24/kint-b24); artifacts 10-reviewer-atom-80.342*.md, 09-integrator-atom-80.344*.md. No local edits/other PRs/tests/secrets.

## Contract
1) Read 80.342; require REVIEW line matching `REVIEW:? sha=<head from 80.344> verdict=PASS rc=0` (colon after REVIEW optional); verify PR OPEN/head/base.
2) Append the verbatim REVIEW line from 80.342 via gh pr edit --body-file -; quote body line.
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
