# Atom persist-c: package copy 06

## Goal
Copy the last package document verbatim into /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/.

## Roadmap
- [ ] copy 06-acceptance-open-questions.md from /tmp/opencode/init-skill/ byte-identical
- [ ] verify with cmp and final file count
- [ ] confirm the 7 package documents plus INDEX.md are present

## Files
- /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/06-acceptance-open-questions.md

## Contract
Source: /tmp/opencode/init-skill/06-acceptance-open-questions.md. Copy must be byte-identical. No other files.

## Checks
1. `cmp -s /tmp/opencode/init-skill/06-acceptance-open-questions.md /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/06-acceptance-open-questions.md` -> exit 0
2. `ls /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/ | wc -l` -> 8

## Prohibitions
Do not edit source files, other directories, or git state. Do not run git commands. Do not reformat the copied file.

## Fail condition
The copy differs from its source or is missing.