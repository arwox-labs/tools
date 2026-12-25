# Atom 80.393: publish group 4 transfer PR via GitHub API and embed diff

## Goal
Integrator: publish via GitHub git data API (gh): read main head SHA (must be 383b4b148bf06bf5dc901bc586da0ed2fe080003), create branch codex/80.392-s8g4-searchdocs from it, upload src/SyncEngine.php and src/SearchDocSync.php contents from /tmp/opencode/kint-main-391 as blobs, create tree with base_tree of main head and create commit (message `refactor(sync): move search doc sync to SearchDocSync (80.392)`), update ref, open PR to main. Wait for CI check `test` completion; quote check-runs JSON with head_sha and conclusion. Run `gh pr diff <n>` and embed verbatim between markers BEGIN PR DIFF / END PR DIFF with sha256 of raw diff and numstat. Print PR number, head SHA, base SHA, CI status. No merge, no tests, no push to main.

## Allowed files
Branch codex/80.392-s8g4-searchdocs and PR in arwoxbx24/kint-b24; report artifact. Read files in /tmp/opencode/kint-main-391.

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
