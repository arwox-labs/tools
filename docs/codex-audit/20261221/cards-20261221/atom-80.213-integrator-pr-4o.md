# Atom 80.213: open PR for atom 4o

## Goal
Integrator: publish /tmp/opencode/kint-fresh/src/SyncEngine.php (atom 4o, expected ~+2/-4 vs current main) on branch codex/80.4o-repair-accounting from current main, open PR to main, wait CI, capture tied check-runs. No merge.

## Allowed files
GitHub arwoxbx24/kint-b24 branch codex/80.4o-repair-accounting and PR to main; read fresh file and artifact 07-builder-atom-80.212*.md. No git push (use GitHub API), no other files/PRs, no tests/secrets.

## Contract
1) Record MAIN via gh api refs/heads/main; verify local `git -C /tmp/opencode/kint-fresh rev-parse HEAD` == MAIN; verify diff numstat vs HEAD <=80 and 1 file; sha256.
2) Create ref codex/80.4o-repair-accounting at MAIN; GET current SyncEngine sha on branch; PUT updated file base64 message "fix(sync): stop counting payment projection as failure and count final flush (4o)".
3) Open PR title "fix(sync): stop counting payment projection as failure and count final flush (4o)" body listing atom/diff/checks; no REVIEW line.
4) gh pr checks <n> --watch --interval 10 pass; capture tied check-runs jq projection.
5) Print PR number, head, base, checks, check-runs, hashes, full gh pr diff. PASS/FAIL.

## Checks
CI pass + tied check-runs; 1 file <=80; diff printed; PASS/FAIL.

## Prohibitions
No git push, no merge/force/delete, no other files/tests/secrets.

## Fail condition
CI fail, >80 lines, mismatch, missing outputs.

## Roadmap
- [ ] Create branch, PUT file, open PR
- [ ] Wait CI and print tied snapshot
