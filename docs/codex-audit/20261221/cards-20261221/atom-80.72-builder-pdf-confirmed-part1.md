# Atom 80.72: PDF attached only on confirmed attachment (part 1)

## Goal
Implement card 1 of analyst artifact /root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.66-analyst-stage6-queue.md in /tmp/opencode/kint-b24-lego/src/SyncEngine.php: in attachInvoicePdf do not mark invoice-pdf as attached merely because matching comment text was found; keep comment-event sent and skip already attached states without rewriting/initiating resend.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
1) Read attachInvoicePdf and the analyst artifact; follow card 1 exactly: remove invoice-pdf:* = attached write in the timelineCommentExists branch, keep comment processing and comment-event:* = sent; early return when invoice-pdf state is already attached without rewriting or resending old PDFs.
2) Keep current pending/outbox/transport error behavior otherwise.
3) No other edits.

## Checks
1. `php -l src/SyncEngine.php` exit 0.
2. `grep -n "attached" src/SyncEngine.php` shows the text-match branch no longer writes attached; early check preserves existing attached state; quote lines.
3. Diff vs pre-edit <=15 changed lines, only SyncEngine.php; report counts.

## Prohibitions
No test edits/creation/run, no other files, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Text match still sets attached, attached state rewritten, >15 lines, or missing outputs.

## Roadmap
- [ ] Remove attached write on text match, add attached pre-check
- [ ] Verify php -l, grep and diff count
