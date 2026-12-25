# Atom 78.3: isolated worktree from fresh origin/main for Lego plan work
id: 78.3

## Goal
Create an isolated git worktree from fresh origin/main for the Lego plan work and prove isolation from live DB, portal and worker; do not touch running services or the main working tree.

## Allowed files
Write only the new worktree under .agent-work/wt/78.3-lego and git metadata (fetch, branch, worktree add). No edits in the main working tree, DB, PM2 or Bitrix24.

## Contract
Repo /root/workspaces/projects/clients/sanatory-avto/kint-b24. Commands: `git fetch origin main`; record `git rev-parse origin/main` and verify `git merge-base --is-ancestor 572426d2573ebdc47818e667e2f55b49be9dd2b6 origin/main`; `git worktree add -b codex/78.3-lego .agent-work/wt/78.3-lego origin/main`; then record `git -C .agent-work/wt/78.3-lego rev-parse HEAD`, `git -C .agent-work/wt/78.3-lego status --porcelain`, `wc -l .agent-work/wt/78.3-lego/src/SyncEngine.php`, `grep -n 'aeb1187' .agent-work/wt/78.3-lego/docs/plans/20261214-syncengine-split.md`. Isolation evidence: `grep -nE 'DB_PATH|/var/lib|b24-cm0sko|bitrix24\.ru' .agent-work/wt/78.3-lego/tests/test_sync.php | head`; `ls .agent-work/wt/78.3-lego/.env* 2>&1` shows absent; main tree status before and after identical. Artifact holds verbatim outputs.

## Checks
1. origin/main contains 572426d and worktree HEAD equals origin/main SHA.
2. Test file shows only :memory:/temp DB paths and no live portal or DB URL.
3. No .env in worktree; main tree untouched before and after.

## Prohibitions
No push or merge, no edits outside the new worktree, no pm2/DB/Bitrix24, no secrets, no manual sync, no test runs.

## Fail condition
Writes outside the new worktree or git metadata, any service or DB contact, or missing verbatim outputs.

## Roadmap
- [ ] Fetch origin/main and verify PR #610 merge commit
- [ ] Create isolated worktree branch codex/78.3-lego
- [ ] Collect isolation evidence and verbatim outputs
