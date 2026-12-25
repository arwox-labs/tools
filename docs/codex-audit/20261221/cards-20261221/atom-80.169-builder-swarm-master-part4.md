# Atom 80.169: swarm-master part 4 — receipts, summary, cycle artifact

## Goal
Builder: extend /tmp/opencode/tools-swarm/bin/swarm-master (part 4 of 4): receipt validation from RUNNER line/artifact, item outcome classification, final summary line, cycle JSON artifact, exit codes. Keep parts 1-3 intact.

## Allowed files
Only /tmp/opencode/tools-swarm/bin/swarm-master. Do not touch other files.

## Contract
1) For each completed child parse its log for the LAST line starting `RUNNER `: extract role, rc=<int> (fallback process exit code), out=<path>. Artifact check: out path exists, non-empty and matches item expect regex with re.MULTILINE.
2) Outcome: rc==0 and artifact ok -> done, reason "". rc==0 artifact missing/bad -> failed reason "missing-pass". rc==29 -> quota reason "quota". rc==124 -> failed reason "timeout". rc==3 exhausted -> failed reason "lock". Other rc -> failed reason "rc=<n>". Store rc, artifact path.
3) Final summary single line: `SWARM-MASTER total=<n> done=<n> failed=<n> skipped=<n> quota=<n> stopped=<done|stop|quota>`; write audit/cycles/<UTC YYYYmmddTHHMMSSZ>.json containing manifest path, stopped, and items map (status, attempts, rc, reason, artifact).
4) Exit codes: 0 when stopped=done and failed=0 and skipped=0; 29 when stopped=quota; 1 otherwise (failed/skipped/stop).
5) If `resume` semantic not present, leave as is: re-running `run` reloads state; items done stay done; failed items stay failed; pending retried. Document this in module docstring.
6) `python3 -m py_compile bin/swarm-master` exit 0; end-to-end dry check with CODEX_SWARM_ROLE_BIN? Use a fake executable via env `SWARM_MASTER_ROLE_BIN` pointing to a temp shell script in /tmp/opencode that echoes `RUNNER role=builder rc=0 out=<temp PASS file>` and writes `PASS` file; manifest 2 items with dependency; run with --audit <tempdir>; quote summary line and cycle JSON. Remove temp files afterward. Numstat new file <=320 lines.

## Checks
Quote py_compile, fake end-to-end summary, numstat.

## Prohibitions
Only this file; no real codex-role runs, no tests, no GitHub, no secrets, no commit/push.

## Fail condition
Syntax error, >320 lines, wrong exit codes or summary, missing outputs.

## Roadmap
- [ ] Add receipt parsing, outcome classification, summary/cycle JSON and exit codes
- [ ] Verify with fake role binary and quote outputs
