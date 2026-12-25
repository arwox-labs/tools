# Atom 80.228: attach REVIEW and merge C1 PR #634

## Goal
Integrator: after reviewer 80.227 PASS, append exact REVIEW line to PR #634 body, confirm CI green on exact head d02f2ef83d874ab98548fea5a11fdce4edf2a0b3, merge allowed method --match-head-commit <head> --delete-branch, print new main SHA and PR state.

## Allowed files
GitHub PR #634 branch codex/80.c1-store-projection (arwoxbx24/kint-b24); read artifacts 10-reviewer-atom-80.227*.md, 09-integrator-atom-80.226*.md. No local edits, no other PRs/files, no tests/secrets.

## Contract
1) Read 80.227; require exact REVIEW line sha=d02f2ef83d874ab98548fea5a11fdce4edf2a0b3 verdict=PASS rc=0; verify PR OPEN, head d02f2ef..., base 298d4e3 (stale base ok if mergeable true).
2) Append REVIEW line via gh pr edit --body-file -; re-read and quote.
3) gh pr checks 634 pass; read allowed merge methods; merge --<allowed> --match-head-commit d02f2ef83d874ab98548fea5a11fdce4edf2a0b3 --delete-branch.
4) Print new main SHA and PR state/mergeCommit. PASS/FAIL.

## Checks
REVIEW quoted; CI pass; MERGED; new main SHA; PASS/FAIL.

## Prohibitions
No force, no other deletion, no other PRs/files, no tests/secrets.

## Fail condition
Reviewer FAIL, CI red, sha mismatch, merge error.

## Roadmap
- [ ] Verify reviewer line and PR state
- [ ] Append body, merge, print new main SHA
