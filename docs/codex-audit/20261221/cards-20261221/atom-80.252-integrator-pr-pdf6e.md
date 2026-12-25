# Atom 80.252: open PR for executable PDF patch

## Goal
Integrator: publish /tmp/opencode/kint-fresh/src/SyncEngine.php (PDF patch 6e partial) on branch codex/80.pdf6e-proof from current GitHub main via API only, open PR, wait CI, capture tied check-runs with head_sha. No merge, no git push.

## Allowed files
GitHub arwoxbx24/kint-b24 branch codex/80.pdf6e-proof and PR; read local file, artifact 07-builder-atom-80.251*.md. No other files/PRs/tests/secrets.

## Contract
1) Record MAIN via gh api refs/heads/main; verify local HEAD == MAIN and numstat <=80 one file; state actual counts; sha256.
2) Create ref at MAIN; GET current src/SyncEngine.php sha on branch; PUT updated content base64 message "fix(sync): require confirmed PDF attachment before marking pdf state attached".
3) Open PR title same; body atoms/diff/checks and note 6e partial, 6a-6f full closure pending; no REVIEW line.
4) gh pr checks <n> --watch --interval 10 pass; quote raw check-runs JSON projecting name,head_sha,status,conclusion,id,html_url; confirm head_sha == PR head.
5) Print PR number, head, base, checks, tied check-runs, hashes, gh pr diff. PASS/FAIL.

## Checks
CI pass + tied head_sha; 1 file <=80; PASS/FAIL.

## Prohibitions
No git push, no merge/force/delete, no other files/tests/secrets.

## Fail condition
CI fail, >80 lines, missing head_sha.

## Roadmap
- [ ] Create branch and PUT file
- [ ] Open PR, wait CI, print tied snapshot
