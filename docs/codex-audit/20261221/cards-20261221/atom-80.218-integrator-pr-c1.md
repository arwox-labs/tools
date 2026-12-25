# Atom 80.218: open PR for atom C1

## Goal
Integrator: publish /tmp/opencode/kint-c1/src/Store.php (atom C1 +8/0) on branch codex/80.c1-store-projection from current main (create branch ref via GitHub API if absent), open PR to main, wait CI, capture tied check-runs. No merge, no git push.

## Allowed files
GitHub arwoxbx24/kint-b24 branch codex/80.c1-store-projection and PR to main; read local file and artifact 07-builder-atom-80.217*.md. No other files/PRs, no tests/secrets.

## Contract
1) Record MAIN via gh api refs/heads/main; verify local HEAD == MAIN and diff numstat 8/0 one file; sha256.
2) Create ref (if absent) at MAIN; GET current Store.php sha via contents?ref=branch; PUT updated content base64 message "feat(store): add mapped deal refs projection (C1)".
3) Open PR title "feat(store): add mapped deal refs projection (C1)" body atoms/diff/checks; no REVIEW line.
4) Wait gh pr checks <n> pass; capture tied check-runs jq; print PR number, head, base, checks, check-runs, hashes, gh pr diff. PASS/FAIL.

## Checks
CI pass + tied check-runs; 1 file 8/0; diff; PASS/FAIL.

## Prohibitions
No git push, no merge/force/delete, no other files/tests/secrets.

## Fail condition
CI fail, wrong counts, missing outputs.

## Roadmap
- [ ] Create branch and PUT file
- [ ] Open PR, wait CI, print tied snapshot
