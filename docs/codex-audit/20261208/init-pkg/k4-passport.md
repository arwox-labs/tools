# Atom k4-passport: docs/passport/init.md

## Confirmation
Владелец подтвердил 2026-12-08 «давай запускай режим записи»; пункт 77 закрыт, пункт 85 — исполнять.

## Goal
Create /root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/passport/init.md from the template /root/workspaces/tools/templates/project-init-passport.md with all 11 sections filled by repository facts.

## Roadmap
- [ ] read the template and the repository facts (AGENTS.md, bin/check.sh, .github/workflows/ci.yml, tests/ list, .agent/init.json, docs/architecture.md)
- [ ] write 11 sections, no {{...}} placeholders left
- [ ] run project-init-check --status-json . and write its verbatim verdict into Состояние инициализации
- [ ] replace the template tail line

## Files
- /root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/passport/init.md (create)

## Contract
Sections exactly the template's 11. Facts only: gate `bash bin/check.sh`; CI `.github/workflows/ci.yml` (job kint-ci); 8 test files, budget 9000 lines (current 8772 per the gate); known defects: SyncEngine.php 2870 lines vs PHPMD 1000, 7 idempotency gaps from the 2026-12-07 report, 4 fields without KINT source (GC_NUMBER, GC_ROOM, ACTUAL_DEPARTURE, PLANNED_DEPARTURE); init state: contract 1, stack php, STATE from tools/bin/init-flag check ., verdict from project-init-check. Logging section: pm2 process kint-b24-sync, logs under /root/.pm2/logs/, 5 log tests required by docs/agent-rules/global/logging-and-observability.md. Architecture delivery section: agents on Linux server, owner on Windows 10 via terminal, git + share/agent-download.

## Checks
1. `grep -c '^## ' /root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/passport/init.md` -> 11
2. `grep -c '{{' /root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/passport/init.md` -> 0
3. `/root/workspaces/tools/bin/project-init-check --status-json .` -> verdict READY

## Prohibitions
Do not modify any other file. Do not invent commands or numbers. Do not run git commands.

## Fail condition
Any check fails or a placeholder remains.
