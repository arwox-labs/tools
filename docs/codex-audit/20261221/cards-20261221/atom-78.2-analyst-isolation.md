# Atom 78.2: exact isolation procedure before any code edit (read-only)
id: 78.2

## Goal
Determine the exact safe isolation procedure for the live worker kint-b24-sync before any code edit: stop with confirmation or switch to a separate release directory with pinned SHA; read-only analysis only.

## Allowed files
Read-only everywhere. Write nothing in the repository, DB or services.

## Contract
Inputs: docs/plans/20261214-syncengine-split.md:106-112, docs/2026-12-02-release-flow.md, docs/2026-12-02-release-prod.md, bin/promote-dev.sh, bin/release-prod.sh, bin/sync-loop.php, .agent-work/20261220-owner-safety/facts-lead.md (PM2 69 script args bin/sync-loop.php, exec cwd repo, pid 3509786). Do not read .env or secrets. Output artifact with verbatim evidence: (1) current launch facts of PM2 69 from facts-lead.md; (2) whether repo has an immutable release directory mechanism: path, script, pinned SHA, rollback; cite file:line; if absent say so; (3) two isolation options with exact commands (stop worker with confirmation; switch worker to separate release directory with pinned SHA) plus rollback and risks; (4) recommended option that keeps the client integration running without touching working DB or Bitrix24. If pm2/network is blocked in sandbox, report the exact refusal and rely on files only.

## Checks
1. Release mechanism cited with file:line or explicitly stated absent.
2. Both options have exact commands and rollback steps.
3. Recommendation carries cited evidence and no unverified numbers.

## Prohibitions
No writes, no pm2 start/stop/restart, no DB, no Bitrix24, no git mutations, no secrets, no manual sync.

## Fail condition
Missing exact commands or rollback, recommendation without source, or any state change.

## Roadmap
- [ ] Read release flow docs and scripts for release directory mechanism
- [ ] Derive both isolation options with commands and rollback
- [ ] Recommend one option with cited evidence
