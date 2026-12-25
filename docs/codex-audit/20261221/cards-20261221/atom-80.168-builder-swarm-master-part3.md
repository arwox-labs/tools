# Atom 80.168: swarm-master part 3 — dispatch loop

## Goal
Builder: extend /tmp/opencode/tools-swarm/bin/swarm-master (part 3 of 4): implement `run` dispatch loop that launches codex-role children with window/dependency/project-writer limits. Keep parts 1-2 intact.

## Allowed files
Only /tmp/opencode/tools-swarm/bin/swarm-master. Do not touch other files.

## Contract
1) `run` loads manifest+state, loop until no child running and no runnable item, or stop/quota:
   - mark pending items skipped with reason `dep <id>` if any depends_on is failed/skipped/quota; item is ready when all depends_on are done.
   - launch ready item while count(running) < window and (item is read-only OR no running writer on same project). One writer per project (non-read-only).
   - command: codex-role <role> <card> --project <project> plus ["--writable", writable] when writable is non-empty. Use PATH codex-role via shutil.which, else /root/workspaces/tools/bin/codex-role.
   - apply item expect regex (default from manifest); log stdout+stderr to audit/swarm-master-logs/<id>-<attempt>.log; start_new_session=True; timeout per item kills process group SIGTERM then SIGKILL, rc=124.
   - before every launch check stop_requested(audit); if set, stop launching (running children allowed to finish) and set stopped="stop". rc=3 (lock wait) sleeps interval then relaunches same attempt up to 5 times before failed reason=lock. rc=29 marks item quota, stopped=quota, no new launches.
   - after each child exits save state atomically (status running while active, attempts incremented on launch).
2) Interrupt/KeyboardInterrupt terminates own children and saves state.
3) `python3 -m py_compile bin/swarm-master` exit 0; `python3 bin/swarm-master run --help` ok; numstat total <=240 lines. Do not run real codex-role children in this atom; dry verify only syntax/help.
4) Parts 4 adds receipt validation and summary; for now after loop print nothing extra beyond `SWARM-MASTER loop-finished` (part 4 refines).

## Checks
Quote py_compile, run --help, numstat.

## Prohibitions
Only this file; no real codex-role launches, no tests, no network/GitHub, no secrets, no commit/push.

## Fail condition
Syntax error, >240 lines, missing limits, missing outputs.

## Roadmap
- [ ] Implement launch/poll loop with window, deps, writer lock, rc=29, stop, timeout
- [ ] Quote verification outputs
