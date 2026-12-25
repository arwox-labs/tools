# Atom 80.51: capture immutable evidence snapshot for PR 625 review
id: 80.51
note: reviewer sandbox has no network (80.49/80.50 FAIL "error connecting to api.github.com"); this atom only captures read-only GitHub evidence for independent reviewer 80.52

## Goal
Collect and print verbatim read-only GitHub evidence for PR #625 at head SHA 78e45c26215203d3dd7dfae4dd2caaecf1826203 so a read-only offline reviewer can verify it; do not edit files or PR, do not merge.

## Allowed files
GitHub read-only API/CLI for PR #625 and read-only clone /tmp/opencode/kint-b24-lego. No file edits (except codex-role output artifact), no branch/PR/main writes, no merge, no DB/PM2/Bitrix24, no secrets.

## Contract
1) `gh pr view 625 --json number,state,headRefOid,baseRefOid,url,body` verbatim.
2) `gh pr checks 625` verbatim.
3) `gh api repos/arwoxbx24/kint-b24/compare/<baseRefOid>...78e45c26215203d3dd7dfae4dd2caaecf1826203 --jq '{files:[.files[]|{filename,status,additions,deletions,changes}]}'` verbatim.
4) `gh api repos/arwoxbx24/kint-b24/contents/src/SyncEngine.php?ref=78e45c26215203d3dd7dfae4dd2caaecf1826203 --jq .content | base64 -d | sha256sum` and `sha256sum /tmp/opencode/kint-b24-lego/src/SyncEngine.php` both verbatim; report whether hashes match.
5) `gh pr diff 625` full diff verbatim (use `--patch` if needed).
6) `git -C /tmp/opencode/kint-b24-lego diff --no-index` not needed; instead print `git -C /tmp/opencode/kint-b24-lego show <baseRefOid>:src/SyncEngine.php | sha256sum` if object exists; if missing report that line.
7) Report `gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha` verbatim and whether it equals baseRefOid/current main.
No edits, no merge, no PR body change.

## Checks
1. All 7 items printed verbatim.
2. File hash equality/mismatch stated explicitly.
3. No write commands used except none.

## Prohibitions
No merge, no PR edits, no push, no local file edits, no tests created/modified/run, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Any GitHub call fails (report exact error), hash comparison missing, or missing diff.

## Roadmap
- [ ] Capture PR view, checks, compare files and file hashes
- [ ] Capture full diff and main SHA; state hash match/mismatch
