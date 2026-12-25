# Atom 80.240: open PR for atom C2

## Goal
Integrator: publish /tmp/opencode/kint-c2/bin/sync.php (atom C2, 1/7 lines) on branch codex/80.c2-cli-store-refs from current main (create ref via GitHub API if absent), open PR to main, wait CI, capture tied check-runs including head_sha. No merge, no git push.

## Allowed files
GitHub arwoxbx24/kint-b24 branch codex/80.c2-cli-store-refs and PR; read local file, artifact 07-builder-atom-80.239*.md. No other files/PRs, no tests/secrets.

## Contract
1) Record MAIN via gh api refs/heads/main; verify local HEAD == MAIN and numstat 1/7 one file; sha256.
2) Create ref at MAIN (if absent); GET current bin/sync.php sha on branch; PUT updated content base64 message "refactor(cli): use Store mapped deal refs projection (C2)".
3) Open PR title same; body atoms/diff/checks/C1 dependency; no REVIEW line.
4) gh pr checks <n> --watch --interval 10 pass; quote raw check-runs JSON projecting name,head_sha,status,conclusion,id,html_url; confirm head_sha equals PR head.
5) Print PR number, head, base, checks, tied check-runs, hashes, gh pr diff. PASS/FAIL.

## Checks
CI pass + tied head_sha; 1 file 1/7; diff; PASS/FAIL.

## Prohibitions
No git push, no merge/force/delete, no other files/tests/secrets.

## Fail condition
CI fail, wrong counts, missing head_sha.

## Roadmap
- [ ] Create branch and PUT file
- [ ] Open PR, wait CI, print tied snapshot
