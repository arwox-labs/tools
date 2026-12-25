# Atom 80.178: merge swarm-master PR

## Goal
Integrator (run with `--project /tmp/opencode/kint-b24-lego --writable /tmp/opencode`): after reviewer 80.177 PASS, append exact REVIEW line to swarm-master PR body in arwox-labs/tools, confirm checks (or record none configured), merge with allowed method --match-head-commit <head> --delete-branch, print new main SHA and PR state.

## Allowed files
GitHub arwox-labs/tools PR from 80.176 and branch codex/swarm-master; read artifacts 10-reviewer-atom-80.177*.md and 09-integrator-atom-80.176*.md. No other PRs/files, no tests, no secrets, no DB/services.

## Contract
1) Read 80.177; require exact REVIEW line sha=<head> verdict=PASS rc=0; verify PR OPEN, base main 80ec4ad5c3f8bc5a6992b37b578ebf59b4a28be0.
2) Append REVIEW line via gh pr edit --body-file -; re-read body and quote line.
3) gh pr checks <n> --repo arwox-labs/tools; if checks exist require pass, else quote no-checks message.
4) Read allow_merge_commit/squash/rebase; merge with allowed method --match-head-commit <head> --delete-branch.
5) Print new main SHA and gh pr view state/mergedAt/mergeCommit.

## Checks
REVIEW line quoted; PR MERGED; new main SHA printed.

## Prohibitions
No force, no other deletion, no other PRs/files, no tests, no secrets.

## Fail condition
Reviewer FAIL, CI red, sha mismatch, merge error, missing outputs.

## Roadmap
- [ ] Verify reviewer line and PR state
- [ ] Append body, merge, print new main SHA
