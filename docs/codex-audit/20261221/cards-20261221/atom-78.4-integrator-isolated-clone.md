# Atom 78.4: isolated clone in /tmp/opencode for Lego plan work
id: 78.4

## Goal
Create an isolated clone of origin/main at /tmp/opencode/kint-b24-lego, branch codex/79-search-norm, and prove offline isolation; do not touch the live working tree, DB, PM2 or Bitrix24.

## Allowed files
Writable only /tmp/opencode (clone and git metadata). No writes in /root/workspaces/projects/clients/sanatory-avto/kint-b24, DB, PM2 or Bitrix24.

## Contract
Origin arwoxbx24/kint-b24 via gh; destination /tmp/opencode/kint-b24-lego. Steps: if destination exists stop and report; `gh repo clone arwoxbx24/kint-b24 /tmp/opencode/kint-b24-lego`; `git -C /tmp/opencode/kint-b24-lego fetch origin main`; `git -C /tmp/opencode/kint-b24-lego checkout -b codex/79-search-norm origin/main`; record `git -C /tmp/opencode/kint-b24-lego rev-parse HEAD` (must be 572426d2573ebdc47818e667e2f55b49be9dd2b6 or newer), `git -C /tmp/opencode/kint-b24-lego status --porcelain`, `wc -l /tmp/opencode/kint-b24-lego/src/SyncEngine.php`, `grep -n 'aeb1187' /tmp/opencode/kint-b24-lego/docs/plans/20261214-syncengine-split.md`, `ls -a /tmp/opencode/kint-b24-lego/.env*` (only .env.example expected), `grep -nE 'DB_PATH|/var/lib|b24-cm0sko|bitrix24\.ru' /tmp/opencode/kint-b24-lego/tests/test_sync.php | head`. Artifact holds verbatim outputs.

## Checks
1. Clone exists at /tmp/opencode/kint-b24-lego on branch codex/79-search-norm from origin/main 572426d or newer.
2. SyncEngine.php is 6125 lines and the plan contains the aeb1187 anchor.
3. Only .env.example exists; test file grep shows :memory: or temp DB only.

## Prohibitions
No edits in the main tree, no push, no merge, no pm2/DB/Bitrix24, no manual sync, no secrets, no test runs.

## Fail condition
Any change outside /tmp/opencode or to services or DB; missing verbatim outputs.

## Roadmap
- [ ] Clone origin and create branch from origin/main
- [ ] Record SHA, line count, plan anchor and git status
- [ ] Collect isolation evidence for .env and test DB paths
