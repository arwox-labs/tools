# Atom 80.150: stage-2 isolation evidence from pm2 state files

## Goal
Read-only analyst: since pm2 CLI is blocked by sandbox (80.149), read PM2 state files directly to prove runtime script/cwd of kint-b24-sync and whether any process runs from /tmp/opencode/kint-b24-lego, and whether dev-sync is online. Extract only safe fields from /root/.pm2/dump.pm2 (jq projection: name, pm_id, pid, status, pm_exec_path, pm_cwd, pm_out_log_path, pm_err_log_path, pm_uptime, restart_time, args) — NEVER print env or secrets. Also inspect /proc/<pid>/cwd and /proc/<pid>/cmdline (readlink/tr) for any listed pid if accessible.

## Allowed files
Read-only /root/.pm2/dump.pm2, /root/.pm2/module_conf.json, /root/.pm2/pm2.log tail (grep safe), /proc/*/cwd, /proc/*/cmdline; audit artifact 80.149. Print report to stdout; do NOT create or edit files, no pm2 mutations, no secrets/env output, no network/Bitrix24/KINT, no tests.

## Contract
1) Quote jq-filtered JSON entries for kint-b24-sync and dev-sync (or state key absent) with schema of dump.pm2 top-level keys first.
2) For any live pid, quote readlink /proc/PID/cwd and cmdline (mask nothing secret; cmdline is script path only).
3) Compare runtime cwd/script with /root/workspaces/projects/clients/sanatory-avto/kint-b24 and /tmp/opencode/kint-b24-lego; check if clone path appears in any PM2 process exec/cwd/args.
4) Verdict stage 2: PASS only if runtime script/cwd point to main project (not clone) and no clone process exists, or immutable release/stopped worker proven; else FAIL with exact missing evidence.

## Checks
Quoted safe jq output and proc evidence; PASS/FAIL.

## Prohibitions
No env/secrets printing, no writes, no service control, no network, no tests.

## Fail condition
Missing safe output or PASS without runtime evidence.

## Roadmap
- [ ] Read safe PM2 dump fields and live proc paths
- [ ] Report runtime isolation verdict
