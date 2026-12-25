# Atom 80.30: map code sites for stages 5-7
id: 80.30

## Goal
Read-only mapping of exact code sites and behavior in /tmp/opencode/kint-b24-lego for stage 5 (unknown booking status must not write STAGE_ID in regular and invoice routes), stage 6 (PDF "attached" only on confirmed file/attachment; lost response -> pending until reconciliation), and stage 7 (ProductRowReader/telemetry and remaining independent leaves), to enable <=80-line atoms on one file each.

## Allowed files
Read-only under /tmp/opencode/kint-b24-lego (src/, bin/, tests/, docs/, bin/codesize-baseline.tsv). No edits, no DB/PM2/Bitrix24, no network, no secrets.

## Contract
For each stage list: exact path:line of current logic, what violates the requirement, smallest atom sequence (each <=3 files, <=80 changed PHP lines, one writer file), reuse opportunities, existing tests/checks that cover it, and rollback. Note any acceptance conflicts (e.g. tests expectations that contradict the target behavior). Cite only observed lines from files.

## Checks
1. Every cited path:line exists in the clone and matches described logic.
2. Each stage has at least one proposed atom with file ownership and line budget.
3. Conflicts/risks named explicitly; no edits claimed.

## Prohibitions
No code/config edits, no custom tests, no DB/PM2/Bitrix24, no network, no secrets.

## Fail condition
Uncited claims, missing stage, or no atom sequence.

## Roadmap
- [ ] Locate and describe stage 5 status and stage 6 PDF code sites
- [ ] Locate stage 7 ProductRowReader sites and propose atom sequence with conflicts
