# Atom 80.201: open policy fix PR via GitHub API (no git push)

## Goal
Integrator: publish fixed /tmp/opencode/kint-policy/bin/check.sh (1-line fix, atom 80.194 PASS: `git show "$base:bin/codesize-transfer-allowlist.txt" | grep -Fxq -e "$transfer_destination"`) to branch codex/80-policy-git-grep from main 298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67 in arwoxbx24/kint-b24 via GitHub REST API only (no git commit/push), open PR, wait CI, capture tied check-runs. No merge.

## Allowed files
GitHub arwoxbx24/kint-b24 branch codex/80-policy-git-grep and PR to main; read /tmp/opencode/kint-policy/bin/check.sh and artifacts 07-builder-atom-80.194*.md. No local edits, no other PRs/files, no secrets, no tests.

## Contract
1) Verify gh api refs/heads/main == 298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67; compute sha256 of local /tmp/opencode/kint-policy/bin/check.sh and confirm `bash -n` exit 0; confirm local diff shows exactly the one-line replacement.
2) Create ref: `gh api repos/arwoxbx24/kint-b24/git/refs -f ref=refs/heads/codex/80-policy-git-grep -f sha=298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67` (if exists pointing elsewhere stop).
3) PUT contents: read current file sha via `gh api repos/arwoxbx24/kint-b24/contents/bin/check.sh?ref=codex/80-policy-git-grep`, then `gh api -X PUT repos/arwoxbx24/kint-b24/contents/bin/check.sh -f message="fix(ci): make transfer allowlist check compatible with git 2.43 (80.194)" -f content=<base64> -f sha=<sha> -f branch=codex/80-policy-git-grep`; quote new commit sha.
4) `gh pr create --repo arwoxbx24/kint-b24 --base main --head codex/80-policy-git-grep --title "fix(ci): make transfer allowlist check compatible with git 2.43" --body ...`; no REVIEW line.
5) Wait `gh pr checks <n> --watch --interval 10` pass; capture tied check-runs jq projection with head_sha/conclusion.
6) Print PR number, head, base, checks, check-runs, `gh pr diff <n>`; PASS/FAIL.

## Checks
CI pass + tied check-runs; 1 file 1/1; diff printed; PASS/FAIL.

## Prohibitions
No git commit/push, no merge/force/delete, no other files/tests/secrets.

## Fail condition
CI fail, wrong file, missing outputs.

## Roadmap
- [ ] Create ref and PUT file via GitHub API
- [ ] Open PR, wait CI, print tied snapshot
