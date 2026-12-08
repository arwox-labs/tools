# Atom verify-write-passport: verify and write the acceptance passport

## Goal
Run 7 independent checks of the init-skill package state and write the acceptance passport /root/workspaces/projects/docs/passport/20261208-init-skill-package-persist.md.

## Roadmap
- [ ] run the 7 checks below and capture verbatim output
- [ ] create the passport with header lines and the checks' results
- [ ] set the last line from the actual result
- [ ] confirm the passport exists and its last line

## Files
- /root/workspaces/projects/docs/passport/20261208-init-skill-package-persist.md (create)

## Checks
1. `for f in 00-overview.md 01-architecture-convergence.md 02-config-schema.md 03-roles-scenarios.md 04-languages-manifests.md 05-patterns-registry.md 06-acceptance-open-questions.md; do cmp -s /tmp/opencode/init-skill/$f /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/$f || echo DIFF $f; done` -> no DIFF lines
2. `grep -c '06-acceptance-and-open-questions' /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/INDEX.md` -> 0
3. `grep -c '06-acceptance-open-questions' /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/INDEX.md` -> 2
4. `test -s /root/workspaces/projects/docs/decisions/20261208-project-init-decisions.md` -> exit 0
5. `for t in claim-guard tails task-block atom-gate todo-gate delegation-audit tail-guard codex-role codex-atom init-flag cred-find skill-add safe-delete utf8-guard; do test -x /root/workspaces/tools/bin/$t || echo MISSING $t; done` -> no MISSING
6. `grep -c 'version: 2.2' /root/.agents/skills/project-init/SKILL.md` -> 1
7. `git -C /root/workspaces/projects ls-tree --name-only origin/main docs/plans/2026-12-07-project-init-skill-package/ | wc -l` -> 8

## Contract
Passport content: header `Дата: 2026-12-08`; `Источник: проверки атома verify-write-passport и verifier out-v2`; `Связи: docs/plans/2026-12-07-project-init-skill-package/INDEX.md; docs/decisions/20261208-project-init-decisions.md`. Sections `## Проверка` (each check with command and result) and `## Вывод`. Last line: `PASSPORT: PASS` if all 7 checks match; otherwise `PASSPORT: FAIL: <failing check>`.

## Prohibitions
Create only the passport file. Do not modify any existing file. Do not run git commands.

## Fail condition
The passport is missing, or its last line does not reflect the real check results.
