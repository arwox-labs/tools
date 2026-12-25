# Atom 80.282: attach REVIEW and merge PR #637 (C2)

## Goal
Integrator: after reviewer 80.281 PASS, append exact REVIEW line to PR #637 body, confirm CI green on exact head, merge allowed method --match-head-commit <head> --delete-branch, print new main SHA and PR state.

## Allowed files
GitHub PR #637 branch codex/80.c2-cli-store-refs (arwoxbx24/kint-b24); read artifacts 10-reviewer-atom-80.281*.md, 09-integrator-atom-80.280*.md in /root/workspaces/tools/docs/codex-audit/20261221/. No local edits, no other PRs/files, no tests/secrets.

## Contract
1) Read 80.281 and 80.280; require exact REVIEW line sha=<head from 80.280> verdict=PASS rc=0; verify PR #637 OPEN, head, base.
2) Append REVIEW line via gh pr edit --body-file -; re-read and quote.
3) gh pr checks 637 pass; read allowed merge methods; merge --<allowed> --match-head-commit <head> --delete-branch.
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
