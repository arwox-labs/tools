# Atom 80.222: open PR for atoms 5b+5c

## Goal
Integrator: publish /tmp/opencode/kint-fresh/src/SyncEngine.php (atoms 5b+5c, <=80 lines) on branch codex/80.5bc-status-owner from current main, open PR, wait CI, capture tied check-runs. No merge, no git push (API only).

## Allowed files
GitHub arwoxbx24/kint-b24 branch codex/80.5bc-status-owner and PR; read local file, artifact 07-builder-atom-80.221*.md. No other files/PRs, no tests/secrets.

## Contract
1) Record MAIN via gh api refs/heads/main; verify local HEAD == MAIN and numstat <=80 one file; sha256.
2) Create ref at MAIN; GET file sha; PUT updated content base64 message "fix(sync): limit status owner to booking enum and split dictionary retry (5b, 5c)".
3) Open PR title matching message; body atoms/diff/checks; no REVIEW line.
4) gh pr checks <n> --watch --interval 10 pass; tie check-runs; print PR number, head, base, checks, check-runs, hashes, full diff. PASS/FAIL.

## Checks
CI pass + tied check-runs; 1 file <=80; diff; PASS/FAIL.

## Prohibitions
No git push, no merge/force/delete, no other files/tests/secrets.

## Fail condition
CI fail, >80 lines, mismatch, missing outputs.

## Roadmap
- [ ] Create branch and PUT file
- [ ] Open PR, wait CI, print snapshot
