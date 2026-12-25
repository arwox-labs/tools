# Atom 80.74: stage 5 guard - do not write STAGE_ID on unknown booking status

## Goal
Implement the code-only part of atom 80.65's artifact (/root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.65-analyst-stage5-queue.md) in /tmp/opencode/kint-b24-lego/src/SyncEngine.php: for unknown/empty booking status do not set STAGE_ID in normal (line ~3163) and invoice (~5207) projection paths, preserving existing stage and other fields; new-deal initial NEW behavior unchanged.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php (tests/ must NOT be touched per bin/check.sh:63).

## Contract
1) Read the analyst card and the exact code at both routes; apply minimal guard only in those two write paths so unknown status omits STAGE_ID from deal update fields while keeping enum/payment/other fields.
2) Do not change FieldMapper signature/contract used elsewhere; existing known-status transitions unchanged; status read errors keep current skip behavior.
3) Note in artifact that tests/ was not modified due to policy.

## Checks
1. `php -l src/SyncEngine.php` exit 0.
2. `grep -n "STAGE_ID" src/SyncEngine.php` quoted around both changed routes showing the guard.
3. Diff vs pre-edit <=55 changed lines, only SyncEngine.php; report counts.

## Prohibitions
No test edits/creation/run, no other files, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Unknown status still writes STAGE_ID in either route, known statuses changed, tests touched, >55 lines, or missing outputs.

## Roadmap
- [ ] Guard STAGE_ID writes on unknown status in both routes
- [ ] Verify php -l, grep and diff count
