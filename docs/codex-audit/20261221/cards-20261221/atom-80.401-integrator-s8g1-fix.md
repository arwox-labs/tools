# Atom 80.401: update PR #653 with PHPStan fixes and embed diff

## Goal
Integrator: PR #653 branch codex/80.396-s8g1-payments is open at `51f8884c71c7a91bdbfe5ca5068adfdf32580cb5`, base 82ac3011. Using GitHub git data API, create a new blob for src/SyncEngine.php and src/PaymentSync.php from /tmp/opencode/kint-main-395, create tree with base_tree of the current branch head commit, create commit (message `fix(sync): resolve PHPStan findings for PaymentSync transfer (80.400)`), update ref of branch codex/80.396-s8g1-payments. Wait for CI check `test` on new head; quote check-runs JSON with head_sha and conclusion. Run `gh pr diff 653` and embed verbatim between markers BEGIN PR DIFF / END PR DIFF with sha256 and numstat. Print PR number, new head SHA, base SHA, CI status. No merge, no tests, no push to main.

## Allowed files
Branch codex/80.396-s8g1-payments / PR #653 in arwoxbx24/kint-b24; report artifact. Read files in /tmp/opencode/kint-main-395.

## Contract
1) Commit updated 2 files onto the PR branch via API; quote new head.
2) Wait CI; quote tied check-runs JSON.
3) Embed verbatim diff + sha256 + numstat.
4) PASS/FAIL.

## Checks
New head commit, CI success tied, diff embedded; PASS/FAIL.

## Prohibitions
No merge, no force, no tests, no secrets, no edits beyond the 2 files.

## Fail condition
CI red, missing diff, sha mismatch.

## Roadmap
- [ ] Commit fixes to the PR branch via API
- [ ] Wait CI and embed diff
