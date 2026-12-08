# Atom write-passport: acceptance passport for the init-skill package

## Goal
Create /root/workspaces/projects/docs/passport/20261208-init-skill-package-persist.md from the verifier artifact out-v2/09-verifier-verify-package.md.

## Roadmap
- [ ] read the verifier artifact and take its 7 results verbatim
- [ ] write the passport with header lines Дата / Источник / Связи
- [ ] include the evidence block: cmp loop, ls-tree count, git log line, skill version, 14 tools
- [ ] verify the last line is exactly PASSPORT: PASS

## Files
- /root/workspaces/projects/docs/passport/20261208-init-skill-package-persist.md

## Contract
Header: Дата: 2026-12-08; Источник: verifier atom verify-package (gpt-6.2-astra, read-only, rc=0) and /tmp/opencode/init-skill/; Связи: docs/plans/2026-12-07-project-init-skill-package/INDEX.md; docs/decisions/20261208-project-init-decisions.md.
Sections: Контекст (3 lines), Проверка (7 criteria with command and result from the artifact), Решение (persisted, decision recorded), last line exactly `PASSPORT: PASS`.
Do not invent any result; every line must come from the artifact or your own command output in this run.

## Checks
1. `test -s /root/workspaces/projects/docs/passport/20261208-init-skill-package-persist.md` -> exit 0
2. `tail -n 1 /root/workspaces/projects/docs/passport/20261208-init-skill-package-persist.md` -> `PASSPORT: PASS`
3. `grep -c 'VERDICT: PASS' /root/workspaces/tools/docs/codex-audit/20261208/init-pkg/out-v2/09-verifier-verify-package.md` -> 1

## Prohibitions
Create only the passport file named in Files. Do not modify the 7 package documents, INDEX.md or the decision record. Do not run git commands. Do not write PASS if the artifact has no VERDICT: PASS line.

## Fail condition
The passport is missing, the last line differs, or the verifier artifact has no PASS verdict.
