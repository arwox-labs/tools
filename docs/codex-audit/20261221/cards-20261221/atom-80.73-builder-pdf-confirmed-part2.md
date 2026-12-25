# Atom 80.73: PDF confirmed only for command carrying FILES (part 2)

## Goal
Implement card 2 of analyst artifact /root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.66-analyst-stage6-queue.md in /tmp/opencode/kint-b24-lego/src/SyncEngine.php: link pending PDF state only to the command that actually contains FILES; on alias success mark attached only when comment ID is positive and that link exists; fallback command without FILES must not mark attached.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
1) Read attachInvoicePdf and analyst card 2; apply only its minimal diff: FILES-bearing command sets pending PDF state/link; fallback without FILES does not; success handler marks attached only if positive comment ID and the FILES link is present.
2) Preserve restart-safe pending behavior and all other paths.
3) No other edits.

## Checks
1. `php -l src/SyncEngine.php` exit 0.
2. `grep -n "FILES\\|pendingPdfState\\|attached" src/SyncEngine.php` quoted lines show single pending-state link beside FILES and no attached from fallback.
3. Diff vs pre-edit <=15 changed lines, only SyncEngine.php; report counts.

## Prohibitions
No test edits/creation/run, no other files, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Fallback still sets attached, link missing, >15 lines, or missing outputs.

## Roadmap
- [ ] Restrict pending/attached link to FILES command with positive ID
- [ ] Verify php -l, grep and diff count
