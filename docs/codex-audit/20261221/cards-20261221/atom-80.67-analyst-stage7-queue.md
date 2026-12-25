# Atom 80.67: analyst queue cards for stage 7 ProductRowReader and leaves

## Goal
Read-only: from /tmp/opencode/kint-b24-lego/src/SyncEngine.php and docs/plans/20261214-syncengine-split.md stage 7, produce ready atom cards for ProductRowReader extraction under existing telemetry and remaining independent leaf extractions to shrink SyncEngine.php toward <=1500 lines without duplicates; each atom ≤3 files and ≤80 lines.

## Allowed files
Read-only: /tmp/opencode/kint-b24-lego/** and /root/workspaces/tools/docs/codex-audit/20261221/**. Write only own artifact in audit dir. No code edits, no tests, no GitHub writes, no DB/PM2/Bitrix24, no secrets.

## Contract
Identify product row reading logic with file:line, telemetry call sites kept, and candidate leaf extractions with exact method ranges, destination class file names already present in src/, line-count expectations, ordering by dependency, and acceptance checks (php -l, grep, bin/check.sh policy constraints). Mark unverified assumptions clearly.

## Checks
Anchored atoms with ≤80-line budgets and destination files that exist.

## Prohibitions
No edits outside artifact, no services/DB/network writes, no tests created/modified/run, no secrets.

## Fail condition
Missing anchors, nonexistent destination files unverified, or budgets unsupported.

## Roadmap
- [ ] Locate ProductRowReader logic and existing target classes
- [ ] Write ordered atom cards with budgets and checks
