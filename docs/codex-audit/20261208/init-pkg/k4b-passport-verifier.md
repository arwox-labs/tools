# Atom k4b-passport-verifier: produce the init passport text

## Goal
Read the template /root/workspaces/tools/templates/project-init-passport.md and the repository, then output the complete markdown text of docs/passport/init.md as your entire answer, with no wrapper text before or after.

## Roadmap
- [ ] read the template and repository facts (AGENTS.md, bin/check.sh, .github/workflows/ci.yml, tests/ list, .agent/init.json, docs/architecture.md)
- [ ] fill exactly the template's 11 sections, no {{...}} placeholders
- [ ] run project-init-check --status-json . and put its verdict verbatim into Состояние инициализации
- [ ] output only the passport markdown

## Facts to use
Gate: bash bin/check.sh; CI: .github/workflows/ci.yml (kint-ci); 8 test files, budget 9000 lines (current 8772); known defects: SyncEngine.php 2870 lines vs PHPMD default 1000, 7 idempotency gaps (report 2026-12-07), 4 fields without KINT source: GC_NUMBER, GC_ROOM, ACTUAL_DEPARTURE, PLANNED_DEPARTURE; init state: contract 1, stack php, STATE from tools/bin/init-flag check ., project-init-check verdict; logging: pm2 kint-b24-sync, logs /root/.pm2/logs/, 5 log tests per docs/agent-rules/global/logging-and-observability.md; delivery: agents on Linux server, owner Windows 10, git plus share and agent-download.

## Checks
1. `grep -c '^## '` on your output text -> 11
2. no `{{` in the output
3. project-init-check verdict quoted verbatim

## Prohibitions
Write no files. Do not invent commands, versions or numbers. Do not add text outside the passport markdown.

## Fail condition
The output has not 11 sections, contains placeholders, or is wrapped in commentary.
