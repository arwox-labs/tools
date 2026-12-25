# Atom 80.245: open PR for atom C2 (corrected counts, local head older than main allowed)

## Goal
Integrator: publish /tmp/opencode/kint-c2/bin/sync.php (atom C2, actual diff 1 added / 8 deleted, 9 changed lines) on branch codex/80.c2-cli-store-refs created at current GitHub main, open PR to main, wait CI, capture tied check-runs including head_sha. No merge, no git push.

## Allowed files
GitHub arwoxbx24/kint-b24 branch codex/80.c2-cli-store-refs and PR; read local file and artifact 07-builder-atom-80.243-builder-c2-verify.md. No other files/PRs, no tests/secrets.

## Contract
1) Record MAIN via gh api refs/heads/main (currently 6cb44b049795358cdd5bf5f6d25d83e24d55bd87). Local HEAD may be an older main — that is expected and not a blocker. Verify local diff `1 8` one file bin/sync.php and php -l earlier PASS; sha256.
2) Create ref codex/80.c2-cli-store-refs at MAIN via gh api git/refs; GET current bin/sync.php sha on that ref via contents endpoint.
3) PUT updated content base64 message "refactor(cli): use Store mapped deal refs projection (C2)" with sha and branch.
4) Open PR title same; body atoms 80.238-80.245/diff/checks/C1 dependency; no REVIEW line.
5) gh pr checks <n> --watch --interval 10 pass; quote raw check-runs JSON projecting name,head_sha,status,conclusion,id,html_url; confirm head_sha equals PR head.
6) Print PR number, head, base, checks, tied check-runs, hashes, gh pr diff. PASS/FAIL.

## Checks
CI pass + tied head_sha; 1 file 1/8; diff; PASS/FAIL.

## Prohibitions
No git push, no merge/force/delete, no other files/tests/secrets.

## Fail condition
CI fail, wrong counts, missing head_sha.

## Roadmap
- [ ] Create branch at current main and PUT file
- [ ] Open PR, wait CI, print tied snapshot
