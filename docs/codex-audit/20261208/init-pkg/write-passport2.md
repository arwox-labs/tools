# Atom passport-write: create the acceptance passport

## Goal
Create exactly one new file: /root/workspaces/projects/docs/passport/20261208-init-skill-package-persist.md. It is the acceptance passport for the init-skill package atom.

## Roadmap
- [ ] read out-v2/09-verifier-verify-package.md and take its verdict line verbatim
- [ ] create the passport file with the content contract below
- [ ] run the 3 checks and print their output
- [ ] confirm the last line of the passport

## Files
- /root/workspaces/projects/docs/passport/20261208-init-skill-package-persist.md (create)

## Contract
The file must contain, in this order:
1. Three header lines: `Дата: 2026-12-08`, `Источник: verifier atom verify-package (gpt-6.2-astra, read-only, rc=0); /tmp/opencode/init-skill/`, `Связи: docs/plans/2026-12-07-project-init-skill-package/INDEX.md; docs/decisions/20261208-project-init-decisions.md`.
2. Section `## Контекст` with 3 lines: package of 7 documents persisted into the repository; INDEX references fixed; decision record created.
3. Section `## Проверка` listing the verifier's 7 criteria, each with the command and the verbatim result from the artifact.
4. Section `## Вывод` with one line: package and decision are in origin/main at commit 5da302cf5; verifier verdict PASS.
5. The final line of the file, exactly: `PASSPORT: PASS`.
Take every result from the artifact; do not invent output.

## Checks
1. `test -s /root/workspaces/projects/docs/passport/20261208-init-skill-package-persist.md` -> exit 0
2. `tail -n 1 /root/workspaces/projects/docs/passport/20261208-init-skill-package-persist.md` -> `PASSPORT: PASS`
3. `grep -c 'VERDICT: PASS' /root/workspaces/tools/docs/codex-audit/20261208/init-pkg/out-v2/09-verifier-verify-package.md` -> 1

## Prohibitions
Create only the passport file. Do not edit any existing file. Do not run git commands.

## Fail condition
The passport is absent after the run, or its last line is not `PASSPORT: PASS`.
