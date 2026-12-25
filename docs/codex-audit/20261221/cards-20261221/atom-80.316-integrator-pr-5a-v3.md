# Atom 80.316: open PR for 5a v3

## Goal
Integrator: publish /tmp/opencode/kint-fresh/src/SyncEngine.php (atom 5a rebuilt on 4h+4i) on branch codex/80.5a-payment-enum2 from current GitHub main via API only, open PR, wait CI, capture tied check-runs with head_sha. No merge, no git push.

## Allowed files
GitHub arwoxbx24/kint-b24 branch codex/80.5a-payment-enum2 and PR; read local file, artifact 07-builder-atom-80.315*.md. No other files/PRs/tests/secrets.

## Contract
1) Record MAIN; verify local HEAD == MAIN and numstat <=80 one file; sha256.
2) Create ref at MAIN; GET current src/SyncEngine.php sha on branch; PUT content base64 message "fix(sync): deliver payment status enum with retryable confirmation (5a)".
3) Open PR title same; body atoms/diff/checks; no REVIEW line.
4) gh pr checks <n> --watch --interval 10 pass; quote raw check-runs JSON projecting name,head_sha,status,conclusion,id,html_url; confirm head_sha == PR head.
5) Print PR number, head, base, checks, check-runs, hashes, gh pr diff. PASS/FAIL.

## Checks
CI pass + tied head_sha; 1 file <=80; PASS/FAIL.

## Prohibitions
No git push, no merge/force/delete, no other files/tests/secrets.

## Fail condition
CI fail, >80 lines, missing head_sha.

## Roadmap
- [ ] Create branch and PUT file
- [ ] Open PR, wait CI, print tied snapshot
