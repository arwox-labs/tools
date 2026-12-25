# Atom 80.141: attach REVIEW line and merge updated PR #628

## Goal
Integrator: after offline reviewer 80.140 PASS on updated PR #628 head, append the exact REVIEW line to PR #628 body, confirm CI green on that head, and merge with allowed method --match-head-commit.

## Allowed files
GitHub PR #628 and branch codex/80-policy-transfer; read audit artifacts 10-reviewer-atom-80.140*.md and 09-integrator-atom-80.139*.md. No local repo edits, no other PR, no product PHP, no tests, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Read reviewer 80.140 artifact and 80.139 artifact; require exact line `REVIEW: sha=<head from 80.139> verdict=PASS rc=0` matching PR head; if FAIL/absent, stop with exact text.
2) `gh pr view 628 --repo arwoxbx24/kint-b24 --json state,headRefOid,baseRefOid,body`; require OPEN, baseRefOid=68710ffb6a90995f87b1887e72b913e6af8e2603.
3) Append REVIEW line to existing body via `gh pr edit 628 --repo arwoxbx24/kint-b24 --body-file -`; re-read body and quote the REVIEW line.
4) `gh pr checks 628 --repo arwoxbx24/kint-b24`; require test pass.
5) Read allowed methods via `gh api repos/arwoxbx24/kint-b24 --jq .allow_merge_commit,.allow_squash_merge,.allow_rebase_merge`; merge `gh pr merge 628 --repo arwoxbx24/kint-b24 --<allowed method> --match-head-commit <head> --delete-branch`.
6) Print new main SHA via gh api and `gh pr view 628 --json state,mergedAt,mergeCommit`.

## Checks
1. REVIEW line verbatim in body.
2. CI pass verbatim.
3. PR state MERGED and new main SHA printed.

## Prohibitions
No force push, no --delete except gh pr merge flag, no other PR/files/tests/services/secrets.

## Fail condition
Reviewer FAIL, CI red, sha mismatch, merge error, or missing outputs.

## Roadmap
- [ ] Verify reviewer line, head, base, CI
- [ ] Append body, merge, print new main SHA
