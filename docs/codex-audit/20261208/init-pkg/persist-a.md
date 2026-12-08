# Atom persist-a: package copy 00-02 + index

## Goal
Copy 3 package documents verbatim into /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/ and write INDEX.md there.

## Roadmap
- [ ] create target directory with mkdir -p
- [ ] copy 00-overview.md, 01-architecture-convergence.md, 02-config-schema.md byte-identical from /tmp/opencode/init-skill/
- [ ] write INDEX.md with header lines Дата/Источник/Связи, list all 7 package files, mark status: specification for the configurator agent, not merged into the project-init skill
- [ ] verify with cmp and ls

## Files
- /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/00-overview.md
- /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/01-architecture-convergence.md
- /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/02-config-schema.md
- /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/INDEX.md

## Contract
Sources: /tmp/opencode/init-skill/<same names>. Copies must be byte-identical to sources. INDEX.md is UTF-8, no BOM, lists the 7 file names, the 8 open questions from 06-acceptance-open-questions.md by title only, and the handover note. No other files.

## Checks
1. `for f in 00-overview.md 01-architecture-convergence.md 02-config-schema.md; do cmp -s /tmp/opencode/init-skill/$f /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/$f || echo DIFF $f; done` -> no DIFF lines
2. `ls /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/ | wc -l` -> 4

## Prohibitions
Do not edit source files, other directories, or git state. Do not run git commands. Do not reformat copied files.

## Fail condition
Any copy differs from its source, any required file missing, or INDEX.md absent.