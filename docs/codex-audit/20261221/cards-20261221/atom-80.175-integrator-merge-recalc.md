# Atom 80.175: attach REVIEW line and merge recalc marker PR

## Goal
Integrator: after offline reviewer 80.174 PASS, append exact REVIEW line to recalc PR body, confirm CI green on exact head, merge with allowed method --match-head-commit, print new main SHA and PR state.

## Allowed files
GitHub PR opened by 80.173 and branch codex/80-recalc-marker; read artifacts 10-reviewer-atom-80.174*.md, 09-integrator-atom-80.173*.md. No local edits, no other PR/files, no tests, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Read reviewer 80.174; require exact REVIEW line sha=<head from 80.173> verdict=PASS rc=0; verify PR OPEN, head, base=0f3885f020fb3ebec1b1aae3ed74f2b20907219c.
2) Append REVIEW line to body via gh pr edit --body-file -; re-read and quote.
3) gh pr checks <n> test pass.
4) Read allowed merge methods; merge with --<allowed> --match-head-commit <head> --delete-branch.
5) Print new main SHA and gh pr view state/mergedAt/mergeCommit.

## Checks
REVIEW line in body; CI pass; PR MERGED; new main SHA printed.

## Prohibitions
No force push, no other deletion, no other PR/files/tests/secrets.

## Fail condition
Reviewer FAIL, CI red, sha mismatch, merge error, missing outputs.

## Roadmap
- [ ] Verify reviewer line, PR base/head, CI
- [ ] Append body, merge, print new main SHA
