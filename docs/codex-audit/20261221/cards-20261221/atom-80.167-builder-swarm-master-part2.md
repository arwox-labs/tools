# Atom 80.167: swarm-master part 2 — state file, status, stop

## Goal
Builder: extend /tmp/opencode/tools-swarm/bin/swarm-master (part 2 of 4): persistent state file, `status` and `stop` subcommands. Keep part 1 CLI/manifest code intact.

## Allowed files
Only /tmp/opencode/tools-swarm/bin/swarm-master. Do not touch other files.

## Contract
1) State path: audit/swarm-master.state.json. Schema {"manifest": <abs path>, "manifest_sha": <sha256 of manifest bytes>, "items": {id: {"status": "pending|running|done|failed|skipped|quota", "attempts": int, "rc": int|null, "reason": str, "artifact": str}}}. Atomic save: write temp file in same dir then os.replace.
2) init_state(audit, manifest_path, items): create state with all items pending when state file missing; if present, load and verify manifest_sha matches, else print error to stderr and exit 2.
3) cmd_status: print one line per manifest item in manifest order: `<id> <status> rc=<rc|-> attempts=<n> <reason>`; exit 0.
4) cmd_stop: write STOP marker file audit/swarm-master.stop containing ISO timestamp, print `SWARM-MASTER stop requested`; exit 0.
5) Implement stop_requested(audit) helper returning bool when audit/swarm-master.stop exists.
6) `python3 -m py_compile bin/swarm-master` exit 0; run `python3 bin/swarm-master status --manifest <temp manifest with 2 items> --audit <temp dir>` (create temp files under /tmp/opencode, remove after via safe-delete or python os.remove in the same command) and quote its output; `run` may stay placeholder until part 3; numstat total for the new file <=160 lines.

## Checks
Quote py_compile, status output, numstat.

## Prohibitions
Only this file; no tests, no network/GitHub, no secrets, no services/DB, no commit/push.

## Fail condition
Syntax error, >160 total lines, state not per schema, missing outputs.

## Roadmap
- [ ] Add state load/save, status and stop commands
- [ ] Verify status/stop on temp manifest and quote checks
