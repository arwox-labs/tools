# Atom 80.65: analyst queue cards for stage 5 statuses

## Goal
Read-only: from /tmp/opencode/kint-b24-lego/src/SyncEngine.php and docs/plans/20261214-syncengine-split.md stage 5, produce ready atom cards implementing: on unknown booking status do not write STAGE_ID (ordinary and invoice routes), keeping old stage; atoms ≤3 files and ≤80 changed lines each, with anchors and acceptance checks.

## Allowed files
Read-only: /tmp/opencode/kint-b24-lego/** and /root/workspaces/tools/docs/codex-audit/20261221/**. Write only own artifact in audit dir. No code edits, no tests, no GitHub writes, no DB/PM2/Bitrix24, no secrets.

## Contract
Locate every place writing STAGE_ID/deal stage in SyncEngine.php (grep with line numbers), identify how unknown status is represented in current code (cite lines), give exact minimal change and split if >80 lines. Report any conflict with existing behavior tests/reception criteria (tests/test_sync.php:738 etc.) as evidence, not guesses.

## Checks
Exact file:line anchors for each write path and planned diff size ≤80 per atom.

## Prohibitions
No edits outside artifact, no services/DB/network writes, no tests created/modified/run, no secrets.

## Fail condition
Missing anchors or unverified assumption presented as fact.

## Roadmap
- [ ] Locate all STAGE_ID write paths
- [ ] Write ready atom cards with budgets and checks
