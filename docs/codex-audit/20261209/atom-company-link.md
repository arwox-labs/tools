# atom: company-link

## Roadmap
- [ ] Read src/SyncEngine.php around lines 970-1045 and 1606-1651
- [ ] Add ensureDealCompanyId so a legally-resolved company is always written to the deal
- [ ] Call it after applyCompanyContacts in the booking path
- [ ] Add regression test in tests/test_sync.php and run bash bin/check.sh

## Goal
When `applyCompanyContacts()` resolves a company (ИНН present) the deal must actually receive `COMPANY_ID`; today the queued `pendingWrites['company-…']` is never flushed on the create path and is dropped when the deal fields are unchanged, so legal entities never appear in deals.

## Files (max 3, only these)
- src/SyncEngine.php
- tests/test_sync.php

## Contract
- New private method `ensureDealCompanyId(int $dealId, int $companyId, string $kintId): void`:
  - no-op when `$dealId <= 0` or `$companyId <= 0`;
  - state key `deal-company:<kintId>` stores `sha1($dealId.':'.$companyId)`; when equal -> no B24 call;
  - otherwise calls `crm.deal.update` with `['id'=>$dealId,'fields'=>['COMPANY_ID'=>$companyId]]`, then saves the state.
- Call it right after `applyCompanyContacts()` in the booking path (after line 1031-1035), using the resolved company id.
- Do not remove the existing `pendingWrites['company-…']` logic; the helper only guarantees the write.
- Idempotent: a second pass over the same booking makes zero B24 calls.

## Checks (run and paste verbatim)
1. `bash bin/check.sh` -> `GATE: PASS`, rc=0.
2. `php tests/test_sync.php` -> all pass, including new label `company-link` proving exactly one `crm.deal.update` with `COMPANY_ID` on first pass and zero on the second.
3. `git diff --stat` -> only src/SyncEngine.php and tests/test_sync.php.

## Prohibitions
- No new files, no dependencies, no schema change, no changes to FieldMapper or bin/*.
- Do not touch .env, secrets, docs, or other tests.
- No git commit, no push, no pm2 commands.

## Fail condition
- gate != PASS, or a resolved company still does not reach `crm.deal.update`, or files outside the list changed.