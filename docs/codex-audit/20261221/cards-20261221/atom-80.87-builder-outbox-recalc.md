# Atom 80.87: durable recalc before ACK for old financial outbox commands (80.64-F)

## Goal
Implement card 6 (80.64-F) of /root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.64-analyst-stage4-queue.md in /tmp/opencode/kint-b24-lego/src/SyncEngine.php: recognize stored financial deal commands in drainOutbox; for a confirmed unambiguous mapping persist the recalculation state before ackOutbox and do not resend stale aggregates from payload; ambiguous mappings stay blocked.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
Read analyst card 6 and code at SyncEngine.php:1310,1414,1430,1457; implement the minimal diff; if the diff exceeds 80 changed lines, stop and report the split point without partial edits.

## Checks
1. `php -l src/SyncEngine.php` exit 0.
2. `grep -n "recalc" src/SyncEngine.php` quote marker lines; ordering persist recalc -> ackOutbox shown.
3. Diff vs pre-edit <=80 changed lines, only SyncEngine.php; report counts or split point.

## Prohibitions
No tests created/modified/run, no other files, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Stale aggregates resent, ambiguous mappings unblocked, >80 lines, or missing outputs.

## Roadmap
- [ ] Classify stored financial commands and persist recalc before ack
- [ ] Verify php -l, grep and diff count
