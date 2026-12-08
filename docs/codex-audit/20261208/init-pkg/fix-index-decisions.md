# Atom fix-index-decisions: INDEX refs + decision record

## Goal
In /root/workspaces/projects: fix 2 wrong file references in docs/plans/2026-12-07-project-init-skill-package/INDEX.md and create docs/decisions/20261208-project-init-decisions.md.

## Roadmap
- [ ] replace every `06-acceptance-and-open-questions.md` with `06-acceptance-open-questions.md` in INDEX.md
- [ ] create docs/decisions/20261208-project-init-decisions.md with header lines Дата / Источник / Связи
- [ ] record the 8 kept defaults and the approval model in the decision document
- [ ] verify by grep and test -s

## Files
- /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/INDEX.md
- /root/workspaces/projects/docs/decisions/20261208-project-init-decisions.md

## Contract
Decision document content, sections:
1. 8 defaults kept: skill path ~/.agents/skills/project-init/; convergence mode, no delete or overwrite without explicit owner yes; writes only pattern manifest files (bin/check.sh, src/, tests/, docs/, .github/workflows/ci.yml); every applied step ends with an executable check; thresholds only from installed tools cited tool:file:line, numbers in config rejected; secrets only .env.example plus symlink description; exactly 1 CI workflow; 10 acceptance criteria from 06-acceptance-open-questions.md.
2. Approval model: the configurator agent approves new pattern entries; the owner receives one result line per delivery and is not asked technical questions.
3. Status: project-init skill is v2.2; the package is a specification and is not merged into the skill; the configurator merges it.
4. Sources: /tmp/opencode/init-skill/ and /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/.
No other files may change.

## Checks
1. `grep -c '06-acceptance-and-open-questions' /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/INDEX.md` -> 0
2. `grep -c '06-acceptance-open-questions' /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/INDEX.md` -> 2
3. `test -s /root/workspaces/projects/docs/decisions/20261208-project-init-decisions.md` -> exit 0 and the file starts with Дата / Источник / Связи

## Prohibitions
Do not edit the 7 package documents, do not touch other directories, do not run git commands, do not add numbers without a source.

## Fail condition
Any check fails, a package document changes, or the decision file is missing or lacks the header lines.
