# Atom 80.64: analyst queue cards for remaining stage 4 atoms

## Goal
Read-only: from /tmp/opencode/kint-b24-lego (src/SyncEngine.php, src/FieldMapper.php), docs/plans/20261214-syncengine-split.md and designer contracts in /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.9-*.md and 04-designer-atom-80.16-*.md, produce an ordered list of ready atom cards for remaining stage 4 items (flushBatches ACK handlers, drainOutbox, applyAcceptances, processPaymentsForBooking, processInvoicesForBooking, syncInvoices, refreshMappedInvoices, syncBooking, syncPayments) where each atom touches ≤3 files and yields ≤80 changed lines vs main.

## Allowed files
Read-only: /tmp/opencode/kint-b24-lego/** and /root/workspaces/tools/docs/codex-audit/20261221/**. Write only your own artifact under /root/workspaces/tools/docs/codex-audit/20261221/. No code edits, no tests, no GitHub writes, no DB/PM2/Bitrix24, no secrets.

## Contract
For each remaining atom give: id, exact file:line anchors, minimal diff description (English), acceptance checks (php -l, grep), expected added/deleted line count ≤80, dependencies/ordering. Correct any designer-contract step that no longer matches current code, citing lines. If a step cannot fit ≤80 lines, split it into smaller atoms.

## Checks
Ordered card list with anchors and line budgets; all steps consistent with current file contents.

## Prohibitions
No edits outside artifact, no commands touching services/DB/network, no tests created/modified/run, no secrets.

## Fail condition
Missing anchors, unverified claims, or a step >80 lines unsplit.

## Roadmap
- [ ] Read contracts and current methods
- [ ] Write ordered ready-to-run atom list with budgets
