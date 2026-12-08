# Atom t1-initflag: files autofill and timeline row

## Goal
In /root/workspaces/tools/bin/init-flag add: (a) automatic `files` detection on `write`; (b) optional `--timeline` that appends one initialization row to `<dir>/docs/TIMELINE.md`.

## Roadmap
- [ ] in write_flag fill files from existing paths: AGENTS.md, docs/architecture.md, docs/passport/init.md (keep previously listed paths)
- [ ] add --timeline to the write parser; after a successful write append one row idempotently
- [ ] row format: table row `| <date> | инициализация проекта | init-flag write | <comma files> |` when the file has a markdown table, otherwise a bullet `- <date> — инициализация проекта (init-flag write)`
- [ ] skip the row when the same date with "инициализация" is already present
- [ ] extend /root/workspaces/tools/bin/init-flag-test with 2 cases and keep the suite green

## Files
- /root/workspaces/tools/bin/init-flag
- /root/workspaces/tools/bin/init-flag-test

## Checks
1. `bash /root/workspaces/tools/bin/init-flag-test` -> all ok, exit 0
2. temp dir with AGENTS.md and docs/architecture.md: `init-flag write <dir> --contract 1 --stack php --timeline` -> init.json files contains both paths and docs/TIMELINE.md has one row
3. second run with --timeline -> still one row

## Prohibitions
Do not change other scripts. Do not break the existing 13 test cases. No git commands.

## Fail condition
Any test red, files not filled, timeline duplicated.
