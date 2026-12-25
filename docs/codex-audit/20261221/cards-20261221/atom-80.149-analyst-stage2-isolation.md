# Atom 80.149: verify stage-2 worker isolation evidence

## Goal
Read-only analyst: gather fresh evidence for stage 2 of docs/plans/20261214-syncengine-split.md: actual runtime state of PM2 process kint-b24-sync (script path, cwd, env/isolation flags), whether dev-sync is running, whether any process uses the clone /tmp/opencode/kint-b24-lego, and compare with 80.70 conclusion (ecosystem.config.js:1385-1391 main project path). Determine whether clone edits are isolated from production/production DB until an immutable release is proven.

## Allowed files
Read-only audit artifact 80.70 and /root/workspaces/tools/ecosystem.config.js; read-only shell commands only: pm2 jlist/describe/show (no mutation), ps, ls, stat, readlink, sha256sum, git status/log. Print full report to stdout; do NOT create or edit files, do NOT restart/stop/reload any service, no DB queries that write, no network/Bitrix24/KINT, no secrets/env values.

## Contract
1) Quote read-only pm2 output for kint-b24-sync: pid, status, pm_cwd, pm_exec_path, args, exec_mode, restarts, uptime; mask any env values (do not print secrets).
2) Quote dev-sync status if listed and any other kint-b24 processes.
3) Quote path/entity checks: is the working file /root/workspaces/projects/clients/sanatory-avto/kint-b24 distinct from /tmp/opencode/kint-b24-lego (ls -di, git rev-parse HEAD vs main 68710ff/policy merge)?
4) State verdict for stage 2 per plan lines 108-112: PASS only if runtime isolation evidence is complete; else FAIL listing exact missing evidence (e.g. immutable release SHA or stopped worker) and risk of any action.

## Checks
Verbatim command outputs; isolated path proof; explicit PASS/FAIL.

## Prohibitions
No writes, no service control (pm2 stop/restart/reload/delete), no DB writes, no secrets printing, no network/Bitrix24, no tests.

## Fail condition
Missing pm2 evidence or PASS without runtime isolation proof.

## Roadmap
- [ ] Collect pm2 and process evidence read-only
- [ ] Compare paths/SHA and report stage-2 verdict
