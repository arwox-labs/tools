# Atom 79.6: publish atom 79 files via GitHub API and open PR to main
id: 79.6

## Goal
Create branch codex/79-search-norm from GitHub main, commit the two changed files via GitHub contents API, verify the diff and open a PR to main; no local git writes and no merge.

## Allowed files
Read /tmp/opencode/kint-b24-lego files. Remote writes only via gh api on arwoxbx24/kint-b24 branch codex/79-search-norm and the PR. No local .git changes, no main working tree changes, no DB/PM2/Bitrix24.

## Contract
1) `BASE=$(gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha)` (expect 572426d...). 2) Create ref `gh api repos/arwoxbx24/kint-b24/git/refs -f ref=refs/heads/codex/79-search-norm -f sha=$BASE` (if exists report and reuse). 3) Get blob sha of src/SyncEngine.php on that ref, update via `gh api -X PUT repos/arwoxbx24/kint-b24/contents/src/SyncEngine.php -f message='refactor(sync): switch search text normalization to SearchText (79.2)' -f content="$(base64 -w0 /tmp/opencode/kint-b24-lego/src/SyncEngine.php)" -f sha=<blob> -f branch=codex/79-search-norm`. 4) Create src/SearchText.php via `gh api -X PUT repos/arwoxbx24/kint-b24/contents/src/SearchText.php -f message='refactor(sync): add SearchText::normalize (79.1)' -f content="$(base64 -w0 /tmp/opencode/kint-b24-lego/src/SearchText.php)" -f branch=codex/79-search-norm`. 5) Verify `gh api repos/arwoxbx24/kint-b24/compare/$BASE...codex/79-search-norm --jq '.files[].filename'` lists only src/SearchText.php and src/SyncEngine.php. 6) Open PR to main with body Atoms 79.1-79.2 and checks php -l; report `gh pr view <n> --json number,url,headRefOid,state` and `gh pr checks <n>` verbatim. Artifact holds outputs; do not merge.

## Checks
1. Remote branch contains exactly 2 changed files (SearchText.php added, SyncEngine.php modified).
2. PR number, URL, head SHA and state reported verbatim.
3. Check-run statuses for head SHA reported verbatim.

## Prohibitions
No local git commit/push, no merge, no force, no main tree edits, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Extra changed files, PR missing, main modified, or missing verbatim outputs.

## Roadmap
- [ ] Create branch and commit two files via contents API
- [ ] Verify compare files and open PR to main
- [ ] Report PR and check statuses verbatim
