# Atom k5b-passport-fix: align passport checklist with fresh checks

## Goal
Output the corrected full markdown text of /root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/passport/init.md, no wrapper text.

## Roadmap
- [ ] read the current passport and run tools/bin/init-flag check . and project-init-check --status-json . from the project root
- [ ] in the acceptance checklist table set the last two rows to the fresh facts: result row quotes the fresh JSON with code 0 verdict READY; readiness row PASS with evidence "docs/passport/init.md присутствует, вердикт READY"
- [ ] remove any statement that the passport is absent or that the verdict is NEEDS
- [ ] keep 11 sections, no {{ placeholders, keep the final line PASSPORT: PASS

## Contract
Only the state and acceptance-checklist statements change; all other facts stay. Quote both commands verbatim as executed in this run.

## Checks
1. `grep -c '^## '` on your output -> 11
2. output contains no `NEEDS` and no `отсутствует` about the passport
3. the quoted verdict equals the actual fresh project-init-check output

## Prohibitions
Write no files. Do not invent data. No text outside the passport markdown.

## Fail condition
Stale NEEDS/absent statements remain, wrong section count, or placeholder.
