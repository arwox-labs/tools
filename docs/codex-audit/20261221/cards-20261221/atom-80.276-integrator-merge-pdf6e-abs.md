# Atom 80.276: attach REVIEW and merge PDF patch PR

## Goal
Integrator: after reviewer 80.275 PASS, append exact REVIEW line to PDF patch PR body, confirm CI green on exact head, merge allowed method --match-head-commit <head> --delete-branch, print new main SHA and PR state.

## Allowed files
GitHub PR branch codex/80.pdf6e-proof (arwoxbx24/kint-b24); read artifacts 10-reviewer-atom-80.275*.md and 09-integrator-atom-80.274*.md in /root/workspaces/tools/docs/codex-audit/20261221/. No local edits, no other PRs/files, no tests/secrets.

## Contract
1) Read 80.275; require exact REVIEW line sha=<head from 80.274> verdict=PASS rc=0; verify PR OPEN, head, base.
2) Append REVIEW line via gh pr edit --body-file -; re-read and quote.
3) gh pr checks <n> pass; read allowed merge methods; merge --<allowed> --match-head-commit <head> --delete-branch.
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
