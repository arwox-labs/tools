# Atom 80.66: analyst queue cards for stage 6 PDF

## Goal
Read-only: from /tmp/opencode/kint-b24-lego/src/SyncEngine.php and docs/plans/20261214-syncengine-split.md stage 6, produce ready atom cards implementing: "attached" marks only Счета/PDF on a confirmed file/attachment; lost response stays pending until reconciliation; old attached values remain history; each atom ≤3 files, ≤80 lines.

## Allowed files
Read-only: /tmp/opencode/kint-b24-lego/** and /root/workspaces/tools/docs/codex-audit/20261221/**. Write only own artifact in audit dir. No code edits, no tests, no GitHub writes, no DB/PM2/Bitrix24, no secrets.

## Contract
Locate current PDF/attachment detection and field write code with file:line, describe exact minimal diff per atom with anchors and acceptance checks (php -l, grep), split any step over 80 lines. Cite evidence for current file formats/fields from code only; mark anything unverified.

## Checks
Anchors and budget ≤80 per atom; checks stated.

## Prohibitions
No edits outside artifact, no services/DB/network writes, no tests created/modified/run, no secrets.

## Fail condition
Missing anchors or unverified claims.

## Roadmap
- [ ] Locate attachment write paths
- [ ] Write ready atom cards with budgets and checks
