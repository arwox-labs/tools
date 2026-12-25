# Atom 80.405: update PR #653 with restored delegates and embed diff

## Goal
Integrator: PR #653 branch codex/80.396-s8g1-payments currently at head 6fdfc4b6907a0e4363b0926ff93a240a2043773b, base 82ac3011. Using GitHub git data API, create new blobs for src/SyncEngine.php and src/PaymentSync.php from /tmp/opencode/kint-main-395, tree with base_tree of branch head commit, commit (message `fix(sync): restore reflection delegates for PaymentSync transfer (80.404)`), update branch ref. Wait CI check `test` on new head; quote check-runs JSON with head_sha and conclusion. Run `gh pr diff 653` and embed verbatim between markers BEGIN PR DIFF / END PR DIFF with sha256 and numstat. Print PR number, new head SHA, base SHA, CI status. No merge, no tests, no push to main.

## Allowed files
Branch codex/80.396-s8g1-payments / PR #653; report artifact. Read files in /tmp/opencode/kint-main-395.

## Contract
1) Commit updated 2 files via API; quote new head.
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
- [ ] Commit delegate restoration onto the PR branch
- [ ] Wait CI and embed diff
