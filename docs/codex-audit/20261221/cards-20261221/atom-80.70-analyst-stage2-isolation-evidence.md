# Atom 80.70: analyst stage 2 worker isolation evidence

## Goal
Read-only: determine from local files how the kint-b24-sync worker is launched (PM2 ecosystem/config, script path, cwd, env file name only) and what change would isolate code changes to /tmp/opencode clone from the running service or to a pinned release directory; do not read secrets/env values, do not touch services.

## Allowed files
Read-only inspection under /root/workspaces/projects/clients/sanatory-avto/kint-b24/** (no .env/secrets) and /root/workspaces/tools/** read-only docs/config refs. Write only artifact under /root/workspaces/tools/docs/codex-audit/20261221/. No edits in project/repo, no pm2 commands that change state (read-only pm2 list/describe allowed only if non-secret), no DB/Bitrix24, no secrets.

## Contract
1) Locate ecosystem/PM2 config files mentioning kint-b24-sync; quote lines with file:line (never print env values or secret paths content; names only).
2) State script path, cwd and interpreter evidence verbatim.
3) Propose the minimal reversible isolation option (pinned release directory with SHA, or stop/restart procedure) with exact commands as recommendations only; mark unverified items.
4) List what owner/architect confirmation is required for irreversible steps.

## Checks
Config evidence quoted with file:line; no secret values printed; options and confirmations listed.

## Prohibitions
No service state changes, no writes outside artifact, no secrets/env value reads, no DB/Bitrix24 calls, no GitHub writes.

## Fail condition
Config not found and unsupported without exact search command output; or any secret value printed.

## Roadmap
- [ ] Locate worker launch configuration read-only
- [ ] Document isolation options and required confirmations
