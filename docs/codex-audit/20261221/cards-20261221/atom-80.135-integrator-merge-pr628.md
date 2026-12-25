# Atom 80.135: attach REVIEW line and merge PR #628

## Goal
Integrator: after offline reviewer 80.132 PASS on PR #628 (head a7997b3fd887b5c09e47d341e8bcbb90b3ff5764, base main 68710ffb6a90995f87b1887e72b913e6af8e2603), append the exact REVIEW line to PR #628 body, confirm CI green on exact head, and merge with allowed method --match-head-commit.

## Allowed files
GitHub PR #628 and branch codex/80-policy-transfer; read audit artifact *reviewer-atom-80.132*.md. No local repo edits, no other PR, no product PHP, no tests, no main tree edits, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Read reviewer artifact; require exact line `REVIEW: sha=a7997b3fd887b5c09e47d341e8bcbb90b3ff5764 verdict=PASS rc=0`; if absent or FAIL, stop with exact text.
2) `gh pr view 628 --repo arwoxbx24/kint-b24 --json state,headRefOid,baseRefOid,body`; require state OPEN, headRefOid=a7997b3..., baseRefOid=68710ff...
3) Append the REVIEW line to existing body (keep all existing body text), write via `gh pr edit 628 --repo arwoxbx24/kint-b24 --body-file -`; verify by re-reading body.
4) `gh pr checks 628 --repo arwoxbx24/kint-b24`; require test pass on this head.
5) Read `gh api repos/arwoxbx24/kint-b24 --jq .allow_merge_commit,.allow_squash_merge,.allow_rebase_merge`; merge with allowed method: `gh pr merge 628 --repo arwoxbx24/kint-b24 --<method> --match-head-commit a7997b3fd887b5c09e47d341e8bcbb90b3ff5764 --delete-branch`.
6) Print new main SHA (`gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha`), `gh pr view 628 --json state,mergedAt,mergeCommit`.

## Checks
1. REVIEW line present verbatim in PR body.
2. CI test pass verbatim.
3. PR state MERGED and new main SHA printed.

## Prohibitions
No force push, no --delete except gh pr merge flag, no other PR/files/tests/services/secrets.

## Fail condition
Reviewer FAIL, CI red, sha mismatch, merge error, or missing outputs.

## Roadmap
- [ ] Verify reviewer line and PR state/CI
- [ ] Update body, merge, print new main SHA and state
