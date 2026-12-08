# Atom k7-passport-fields: correct the four-fields row

## Goal
Output the corrected full markdown text of /root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/passport/init.md, no wrapper text.

## Roadmap
- [ ] read src/FieldMapper.php function dealGuestCardFields and confirm the mappings
- [ ] replace the row about 4 fields without a KINT source with the verified facts
- [ ] keep 11 sections, no placeholders, final line PASSPORT: PASS
- [ ] quote project-init-check and init-flag outputs fresh

## Facts
GC_NUMBER <- НомерКарты/Номер; GC_ROOM <- guest room or НомерГостиницы/НомерКомнаты; ACTUAL_DEPARTURE <- ФактическийВыезд; PLANNED_DEPARTURE <- ПлановыйВыезд (src/FieldMapper.php dealGuestCardFields). The 2026-12-07 portal audit measured 0/61 filled for these fields; the mapping exists, the data did not arrive.

## Checks
1. `grep -c '^## '` on output -> 11
2. output contains the field names GC_NUMBER and ПлановыйВыезд
3. quoted verdicts equal the fresh command outputs

## Prohibitions
Write no files. Do not invent data. No text outside the passport markdown.

## Fail condition
Wrong section count or the row still claims the mapping is unknown.
