# Atom 80.158: attach REVIEW line and merge PR #629

## Goal
Integrator: after offline reviewer 80.157 PASS on PR #629 (head b51f1da89bcd45d0abdf3ba679ae45671227e1a2, base 20daafaa2e14486fd736c0399b96a11d3411b22e), append exact REVIEW line to MR body, confirm CI green on exact head, merge with allowed method --match-head-commit, print new main SHA and PR state.

## Allowed files
GitHub PR #629 and branch codex/80.81-booking-flush; read audit artifacts 10-reviewer-atom-80.157*.md, 09-integrator-atom-80.156*.md, 09-integrator-atom-80.153*.md. No local edits, no other PR/files, no tests, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Read reviewer 80.157; require exact `REVIEW: sha=b51f1da89bcd45d0abdf3ba679ae45671227e1a2 verdict=PASS rc=0`; verify `gh pr view 629 --repo arwoxbx24/kint-b24 --json state,headRefOid,baseRefOid,body` shows OPEN, head=b51f..., base=20daaf...
2) Append REVIEW line to existing body via gh pr edit --body-file -; re-read and quote REVIEW line.
3) `gh pr checks 629 --repo arwoxbx24/kint-b24` test pass.
4) Read allowed merge methods via gh api; merge `gh pr merge 629 --repo arwoxbx24/kint-b24 --<allowed method> --match-head-commit b51f1da89bcd45d0abdf3ba679ae45671227e1a2 --delete-branch`.
5) Print new main SHA and `gh pr view 629 --json state,mergedAt,mergeCommit`.

## Checks
REVIEW line quoted in body; CI pass; PR MERGED; new main SHA printed.

## Prohibitions
No force push, no other deletion, no other PR/files/tests/secrets.

## Fail condition
Reviewer FAIL, CI red, sha mismatch, merge error, missing outputs.

## Roadmap
- [ ] Verify reviewer line, PR state/base/head, CI
- [ ] Append body, merge, print new main SHA
