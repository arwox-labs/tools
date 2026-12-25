# Atom 80.164: attach REVIEW line and merge functional batch1 PR

## Goal
Integrator: after offline reviewer 80.163 PASS, append exact REVIEW line to PR body of functional batch1, confirm CI green on exact head, merge with allowed method --match-head-commit, print new main SHA and PR state.

## Allowed files
GitHub PR opened by 80.162 and its branch codex/80-functional-batch1; read artifacts 10-reviewer-atom-80.163*.md, 09-integrator-atom-80.162*.md, 09-integrator-atom-80.160*.md. No local edits, no other PR/files, no tests, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Read reviewer artifact; require exact REVIEW line sha=<head from 80.162> verdict=PASS rc=0; `gh pr view <n> --repo arwoxbx24/kint-b24 --json state,headRefOid,baseRefOid,body` shows OPEN, base=f0961bdfd10b5ed4150b316f3bf5e50b1cd1ab20.
2) Append REVIEW line to body via gh pr edit --body-file -; re-read and quote.
3) gh pr checks <n> test pass.
4) Read allowed merge methods; merge `gh pr merge <n> --repo arwoxbx24/kint-b24 --<allowed> --match-head-commit <head> --delete-branch`.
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
