# Atom 80.417: publish group 7 transfer PR via GitHub API and embed diff

## Goal
Integrator: publish via GitHub git data API (gh): read main head SHA (must be 346973a6119cdf5b2377db68dce33f000926ea6b), create branch codex/80.416-s8g7-companies from it, upload src/SyncEngine.php and src/CompanyProjection.php contents from /tmp/opencode/kint-main-415 as blobs, create tree with base_tree of main head and create commit (message `refactor(sync): move company projection to CompanyProjection (80.416)`), update ref, open PR to main. Wait for CI check `test` completion; quote check-runs JSON with head_sha and conclusion. Run `gh pr diff <n>` and embed verbatim between markers BEGIN PR DIFF / END PR DIFF with sha256 of raw diff and numstat. Print PR number, head SHA, base SHA, CI status. No merge, no tests, no push to main.

## Allowed files
Branch codex/80.416-s8g7-companies and PR in arwoxbx24/kint-b24; report artifact. Read files in /tmp/opencode/kint-main-415.

## Contract
1) Create branch/commit via API from exact main head; quote PR number/head/base.
2) Wait CI; quote tied check-runs JSON.
3) Embed verbatim diff + sha256 + numstat.
4) PASS/FAIL.

## Checks
PR opened, CI success tied to head, diff embedded; PASS/FAIL.

## Prohibitions
No merge, no force, no tests, no secrets, no edits beyond the 2 builder files.

## Fail condition
CI red, head/base mismatch, diff missing.

## Roadmap
- [ ] Create branch and PR via API from builder files
- [ ] Wait CI and embed diff evidence
