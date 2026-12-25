# Atom 80.279: attach REVIEW and merge PR #638 (4o)

## Goal
Integrator: after reviewer 80.278 PASS, append exact REVIEW line to PR #638 body, confirm CI green on exact head e08b6ebb52c054238252866e53b19d79bfc0ba8b, merge allowed method --match-head-commit <head> --delete-branch, print new main SHA and PR state.

## Allowed files
GitHub PR #638 branch codex/80.4o-repair-accounting (arwoxbx24/kint-b24); read artifacts 10-reviewer-atom-80.278*.md and 09-integrator-atom-80.277*.md in /root/workspaces/tools/docs/codex-audit/20261221/. No local edits, no other PRs/files, no tests/secrets.

## Contract
1) Read 80.278; require exact REVIEW line sha=e08b6ebb52c054238252866e53b19d79bfc0ba8b verdict=PASS rc=0; verify PR #638 OPEN, head, base.
2) Append REVIEW line via gh pr edit --body-file -; re-read and quote.
3) gh pr checks 638 pass; read allowed merge methods; merge --<allowed> --match-head-commit e08b6ebb52c054238252866e53b19d79bfc0ba8b --delete-branch.
4) Print new main SHA and PR state/mergeCommit. PASS/FAIL.

## Checks
REVIEW quoted; CI pass; MERGED; new main SHA; PASS/FAIL.

## Prohibitions
No force, no other deletion, no other PRs/files, no tests, no secrets.

## Fail condition
Reviewer FAIL, CI red, sha mismatch, merge error.

## Roadmap
- [ ] Verify reviewer line and PR state
- [ ] Append body, merge, print new main SHA
