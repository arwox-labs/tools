# Atom verify-package: independent check of init-skill package persistence

## Goal
Independently verify that the 7-document project-init package is persisted in the agent-contour repository, that the decision record exists, and that the contour tools named by the package are executable. Read-only; return one verdict line.

## Roadmap
- [ ] run every check below and capture verbatim output
- [ ] compare copies with /tmp/opencode/init-skill sources
- [ ] check decision record and skill version
- [ ] print VERDICT: PASS or VERDICT: FAIL: <reason>

## Checks
1. `for f in 00-overview.md 01-architecture-convergence.md 02-config-schema.md 03-roles-scenarios.md 04-languages-manifests.md 05-patterns-registry.md 06-acceptance-open-questions.md; do cmp -s /tmp/opencode/init-skill/$f /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/$f || echo DIFF $f; done` -> no DIFF lines
2. `grep -c '06-acceptance-and-open-questions' /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/INDEX.md` -> 0 and `grep -c '06-acceptance-open-questions' ...` -> 2
3. `test -s /root/workspaces/projects/docs/decisions/20261208-project-init-decisions.md` -> exit 0; first 3 lines are Дата / Источник / Связи
4. `for t in claim-guard tails task-block atom-gate todo-gate delegation-audit tail-guard codex-role codex-atom init-flag cred-find skill-add safe-delete utf8-guard; do test -x /root/workspaces/tools/bin/$t || echo MISSING $t; done` -> no MISSING
5. `grep -c 'version: 2.2' /root/.agents/skills/project-init/SKILL.md` -> 1 and `grep -ci 'registry\|реестр' /root/.agents/skills/project-init/SKILL.md` -> 0
6. `git -C /root/workspaces/projects log --oneline -2` -> contains docs(plans) package commit; `git -C /root/workspaces/projects status --porcelain` -> only the INDEX.md modification and the untracked decision file
7. `git -C /root/workspaces/projects ls-tree --name-only origin/main docs/plans/2026-12-07-project-init-skill-package/ | wc -l` -> 8 and `git -C /root/workspaces/projects log --oneline -5 origin/main` -> contains a `docs(plans)` commit for the package

## Prohibitions
Read-only. Do not modify, create or delete any file. Do not run git write commands. Do not report PASS if any check output differs from the expectation above.

## Fail condition
Any check differs from its expected output; in that case print VERDICT: FAIL: with the exact failing command and output.
