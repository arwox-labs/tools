# Atom 80.413: update PR #653 with quoted @SuppressWarnings and embed diff

## Goal
Integrator: PR #653 branch codex/80.396-s8g1-payments currently head 7ebbc0d80b1708517a7d4030c731959d5fcffde1, base 82ac3011. Using GitHub git data API, create new blob for src/SyncEngine.php from /tmp/opencode/kint-main-395, tree with base_tree of branch head commit, commit (message `chore(sync): quote PHPMD suppression annotation (80.412)`), update branch ref. Wait CI check `test` on new head; quote check-runs JSON with head_sha and conclusion. Run `gh pr diff 653` and embed verbatim between markers BEGIN PR DIFF / END PR DIFF with sha256 and numstat. Print PR number, new head SHA, base SHA, CI status. No merge, no tests, no push to main.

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
- [ ] Commit quoted annotation onto the PR branch
- [ ] Wait CI and embed diff
