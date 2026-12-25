# Atom 80.155: attach REVIEW line and merge atom 80.81 PR

## Goal
Integrator: after offline reviewer 80.154 PASS, append exact REVIEW line to atom 80.81 PR body, confirm CI green on exact head, merge with allowed method --match-head-commit, print new main SHA and PR state.

## Allowed files
GitHub PR opened by 80.153 and its branch codex/80.81-booking-flush; read artifacts 10-reviewer-atom-80.154*.md and 09-integrator-atom-80.153*.md. No local edits, no other PR/files, no tests, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Read reviewer artifact; require `REVIEW: sha=<head from 80.153> verdict=PASS rc=0`, PR OPEN, baseRefOid=20daafaa2e14486fd736c0399b96a11d3411b22e.
2) Append REVIEW line to existing body via gh pr edit; re-read and quote.
3) `gh pr checks <n>` test pass.
4) Read allow_merge_commit/squash/rebase; merge with allowed method --match-head-commit <head> --delete-branch.
5) Print new main SHA and `gh pr view <n> --json state,mergedAt,mergeCommit`.

## Checks
REVIEW line quoted in body; CI pass; PR MERGED and new main SHA printed.

## Prohibitions
No force push, no other deletion, no other PR/files/tests/secrets.

## Fail condition
Reviewer FAIL, CI red, sha mismatch, merge error, missing outputs.

## Roadmap
- [ ] Verify reviewer line, PR base/head, CI
- [ ] Append body, merge, print new main SHA
