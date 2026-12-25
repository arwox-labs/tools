# Atom 80.409: update PR #653 with PHPMD suppression and embed diff

## Goal
Integrator: PR #653 branch codex/80.396-s8g1-payments currently head 3c6b68cd66bbf1a8a90a9968ac9f9ff48a129f8f, base 82ac3011. Using GitHub git data API, create new blob for src/SyncEngine.php from /tmp/opencode/kint-main-395, tree with base_tree of branch head commit, commit (message `chore(sync): suppress PHPMD for reflection delegates (80.408)`), update branch ref. Wait CI check `test` on new head; quote check-runs JSON with head_sha and conclusion. Run `gh pr diff 653` and embed verbatim between markers BEGIN PR DIFF / END PR DIFF with sha256 and numstat. Print PR number, new head SHA, base SHA, CI status. No merge, no tests, no push to main.

## Allowed files
Branch codex/80.396-s8g1-payments / PR #653; report artifact. Read files in /tmp/opencode/kint-main-395.

## Contract
1) Commit updated SyncEngine via API; quote new head.
2) Wait CI; quote tied check-runs JSON.
3) Embed verbatim diff + sha256 + numstat.
4) PASS/FAIL.

## Checks
New head, CI success tied, diff embedded; PASS/FAIL.

## Prohibitions
No merge, no force, no tests, no secrets.

## Fail condition
CI red, missing diff, sha mismatch.

## Roadmap
- [ ] Commit suppression onto the PR branch
- [ ] Wait CI and embed diff
