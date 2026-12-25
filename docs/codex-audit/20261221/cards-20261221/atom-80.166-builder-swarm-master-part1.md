# Atom 80.166: swarm-master part 1 — CLI and manifest validation

## Goal
Builder: create NEW file /tmp/opencode/tools-swarm/bin/swarm-master (Python 3 stdlib only, executable shebang #!/usr/bin/env python3), part 1 of 4. Implement module docstring/usage, argparse CLI and manifest loader/validator only.

## Allowed files
Only /tmp/opencode/tools-swarm/bin/swarm-master (create, then chmod +x). Do not touch other files.

## Contract
1) CLI: subcommands `run --manifest FILE --audit DIR [--window N] [--timeout SEC] [--interval SEC]`, `status --manifest FILE --audit DIR`, `stop --manifest FILE --audit DIR`. --window default 5, allowed 1..10, else exit 2. --timeout default 1800 seconds >=1. --interval default 10 seconds >=0.
2) load_manifest(path): parse JSON {"items":[{"id","role","card","project","depends_on"(optional list),"expect"(optional regex, default "^PASS$"),"writable"(optional),"read_only"(optional bool)}]}; validate non-empty list, unique ids, required non-empty id/role/card/project, depends_on references exist, dependency graph acyclic (DFS), else print error to stderr and exit 2. Normalize defaults.
3) Define role sets: READ_ONLY_ROLES={"analyst","explorer","designer","reviewer","critic","verifier","plan"}; READ_ONLY=True also if item.read_only.
4) Other subcommand handlers may be placeholders that exit 2 with "not implemented" — they are completed in parts 2-4.
5) `python3 -m py_compile bin/swarm-master` exit 0; `python3 bin/swarm-master --help` shows the three subcommands; `git diff --numstat` (new file) <=80 added lines.

## Checks
Quote py_compile result, --help output first lines, numstat.

## Prohibitions
Only this file; no tests, no network, no GitHub, no secrets, no services/DB, no commit/push.

## Fail condition
Syntax error, >80 lines, wrong CLI, missing validation, missing outputs.

## Roadmap
- [ ] Write CLI, usage and manifest validator
- [ ] Verify parse/validation and quote checks
