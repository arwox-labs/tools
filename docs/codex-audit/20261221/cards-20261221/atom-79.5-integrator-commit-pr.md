# Atom 79.5: commit, push and open PR for atom 79 (search text extraction)
id: 79.5

## Goal
Commit the two changed files in /tmp/opencode/kint-b24-lego on branch codex/79-search-norm, push to origin and open a PR to main with evidence; do not merge and do not touch the live tree or services.

## Allowed files
Writable only /tmp/opencode/kint-b24-lego (git commit on branch codex/79-search-norm) and remote branch/push + PR. No edits in /root/workspaces/projects/clients/sanatory-avto/kint-b24, DB, PM2 or Bitrix24.

## Contract
In /tmp/opencode/kint-b24-lego verify `git status --porcelain` shows only ` M src/SyncEngine.php` and `?? src/SearchText.php`; ensure no .env. `git add src/SearchText.php src/SyncEngine.php` and commit with message `refactor(sync): extract search text normalization (79.1-79.2)` and trailers matching project convention if required (no secrets). Push `git push -u origin codex/79-search-norm`. Create PR: `gh pr create --base main --head codex/79-search-norm --title "refactor(sync): extract SearchText::normalize (79)" --body "..."` body states atoms 79.1-79.2, files, checks php -l. Then record `gh pr view <n> --json number,state,headRefOid,url` and `gh pr checks <n>` (or check-runs API) verbatim. Do not merge.

## Checks
1. Commit exists on branch codex/79-search-norm with exactly 2 files changed; push succeeded.
2. PR number, URL, head SHA and state reported verbatim.
3. Current check-run statuses for the head SHA reported verbatim (pending is accepted).

## Prohibitions
No merge, no force push, no edits to main tree, no DB/PM2/Bitrix24, no secrets, no .env commit.

## Fail condition
Commit includes extra files or .env, push fails, PR not created, or missing verbatim outputs.

## Roadmap
- [ ] Verify status, commit two files and push branch
- [ ] Open PR to main and collect PR + checks evidence
