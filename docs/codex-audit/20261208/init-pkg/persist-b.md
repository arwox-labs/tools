# Atom persist-b: package copy 03-05

## Goal
Copy 3 package documents verbatim into /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/.

## Roadmap
- [ ] copy 03-roles-scenarios.md, 04-languages-manifests.md, 05-patterns-registry.md from /tmp/opencode/init-skill/ byte-identical
- [ ] verify with cmp and ls
- [ ] report any difference instead of fixing source

## Files
- /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/03-roles-scenarios.md
- /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/04-languages-manifests.md
- /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/05-patterns-registry.md

## Contract
Sources: /tmp/opencode/init-skill/<same names>. Copies must be byte-identical. No other files, no edits to INDEX.md.

## Checks
1. `for f in 03-roles-scenarios.md 04-languages-manifests.md 05-patterns-registry.md; do cmp -s /tmp/opencode/init-skill/$f /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/$f || echo DIFF $f; done` -> no DIFF lines
2. `ls /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/ | wc -l` -> 7

## Prohibitions
Do not edit source files, other directories, or git state. Do not run git commands. Do not reformat copied files.

## Fail condition
Any copy differs from its source or any required file missing.