# Atom 80.389: publish group 3 transfer PR via GitHub API and embed diff

## Goal
Integrator: local git mutation of .git is blocked in sandbox, so publish via GitHub git data API using gh: read main head SHA (must be 925c77685dba1f6d360d8960eb09e0a01fa3ec18), create branch codex/80.388-s8g3-status from it, upload src/SyncEngine.php and src/BookingStatusProjection.php contents from /tmp/opencode/kint-fresh as blobs, create tree with base_tree of main head and create commit (message `refactor(sync): move booking status projection to BookingStatusProjection (80.388)`), update ref, open PR to main. Wait for CI check `test` completion; quote check-runs JSON with head_sha and conclusion. Run `gh pr diff <n>` and embed verbatim between markers BEGIN PR DIFF / END PR DIFF with sha256 of raw diff and numstat. Print PR number, head SHA, base SHA, CI status. No merge, no tests, no push to main.

## Allowed files
Branch codex/80.388-s8g3-status and PR in arwoxbx24/kint-b24; report artifact. Read files in /tmp/opencode/kint-fresh.

## Contract
1) Create branch/commit via API from exact main head; quote PR number/head/base.
2) Wait CI; quote tied check-runs JSON.
3) Embed verbatim diff + sha256 + numstat.
4) PASS/FAIL.

## Checks
PR opened, CI success tied to head, diff embedded; PASS/FAIL.

## Prohibitions
No merge, no force, no tests, no secrets, no file edits beyond the 2 builder files.

## Fail condition
CI red, head/base mismatch, diff missing.

## Roadmap
- [ ] Create branch and PR via API from builder files
- [ ] Wait CI and embed diff evidence
