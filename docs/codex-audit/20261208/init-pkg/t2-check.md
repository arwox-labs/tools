# Atom t2-check: per-project AGENTS limit and index coverage

## Goal
In /root/workspaces/tools/bin/project-init-check add: (a) the 120-line limit becomes per-project via `.agent/init.json` key `agents_max_lines` (integer, default 120); (b) a new reason `index_missing_rules` when AGENTS.md points to a contract document ("Полный контракт: <path>") and some rule numbers of that document are not covered by §N or §A–B references in AGENTS.md.

## Roadmap
- [ ] read init.json already loaded; limit = int agents_max_lines when valid else 120; use it in both the --status-json path and check_project
- [ ] extract rule numbers from the contract doc lines `^[0-9]+\.`; extract covered numbers from AGENTS.md occurrences of `§N` and `§N–M` or `§N-M`
- [ ] if any number is missing add reason index_missing_rules and map it to CONFLICT
- [ ] extend /root/workspaces/tools/bin/project-init-test with 2 fixtures: 150-line AGENTS with limit 200 -> ready; index missing rule -> CONFLICT reason
- [ ] keep the existing suite green

## Files
- /root/workspaces/tools/bin/project-init-check
- /root/workspaces/tools/bin/project-init-test

## Checks
1. `bash /root/workspaces/tools/bin/project-init-test` -> green
2. kint-b24 `project-init-check --status-json .` -> READY (index covers all 86 rules)
3. a temp project with a contract of 3 rules and only §1 in AGENTS.md -> CONFLICT with index_missing_rules

## Prohibitions
Do not change other scripts. Do not change the JSON schema keys. No git commands.

## Fail condition
Any test red or kint-b24 no longer READY.
