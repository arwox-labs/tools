# Atom 80.255: open PR for atom 4o v2

## Goal
Integrator: publish /tmp/opencode/kint-fresh/src/SyncEngine.php (atom 4o) on branch codex/80.4o-repair-accounting created at current GitHub main via API only, open PR, wait CI, capture tied check-runs with head_sha. No merge, no git push.

## Allowed files
GitHub arwoxbx24/kint-b24 branch codex/80.4o-repair-accounting and PR; read local file, artifact 07-builder-atom-80.244*.md or 07-builder-atom-80.260*.md in /root/workspaces/tools/docs/codex-audit/20261221/. No other files/PRs/tests/secrets.

## Contract
1) Record MAIN via gh api refs/heads/main; verify local HEAD == MAIN and numstat <=80 one file; state actual counts; sha256.
2) Create ref at MAIN; GET current src/SyncEngine.php sha on branch (if ref already exists and PR exists open, stop and report); PUT content base64 message "fix(sync): stop counting payment projection as failure and count final flush (4o)".
3) Open PR title same; body atoms/diff/checks; no REVIEW line.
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
