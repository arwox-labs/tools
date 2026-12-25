# Atom 80.231: open PR for allowlist extension

## Goal
Integrator: publish /tmp/opencode/kint-policy2/bin/codesize-transfer-allowlist.txt (13 added lines) on branch codex/80-policy-allowlist (created at current main) via GitHub API only, open PR, wait CI, capture tied check-runs with head_sha. No merge, no git push.

## Allowed files
GitHub arwoxbx24/kint-b24 branch codex/80-policy-allowlist and PR; read local file/artifact 07-builder-atom-80.230*.md. No other files/PRs/tests/secrets.

## Contract
1) Record MAIN via gh api refs/heads/main; verify local HEAD == MAIN and numstat 13/0 one file; sha256.
2) Create ref at MAIN; GET current allowlist sha; PUT base64 message "chore(policy): extend transfer allowlist for stage 8 destinations".
3) Open PR title same; body atoms/checks; no REVIEW line.
4) gh pr checks <n> --watch --interval 10 pass; quote raw check-runs JSON projecting name,head_sha,status,conclusion,id,html_url.
5) Print PR number, head, base, checks, tied check-runs, diff; PASS/FAIL.

## Checks
CI pass + tied head_sha; 1 file 13/0; PASS/FAIL.

## Prohibitions
No git push, no merge/force/delete, no other files/tests/secrets.

## Fail condition
CI fail, wrong counts, missing head_sha.

## Roadmap
- [ ] Create branch and PUT file
- [ ] Open PR, wait CI, print tied snapshot
