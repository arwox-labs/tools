# Atom 80.261: apply atoms 5b + 5c

## Goal
Builder: in /tmp/opencode/kint-fresh/src/SyncEngine.php (main with 4o) implement 5b+5c per /root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.190-analyst-5a-5d-spec.md: 5b keep applyStatusEnums responsible only for stage and booking enum, remove $invoiced/$paid parameters and payment-enum computation/write block, update all callers and contract comment; 5c retry condition must check only the booking enum dictionary; keep creatingDeal fallback. Locate anchors by grep. No commit/push.

## Allowed files
Only /tmp/opencode/kint-fresh/src/SyncEngine.php; read-only artifact /root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.190-analyst-5a-5d-spec.md.

## Contract
1) Quote fresh anchors with line numbers.
2) Apply minimal change; do not implement 5a or 5d; no unrelated edit.
3) php -l src/SyncEngine.php exit 0; git diff --numstat HEAD <=80 changed lines, only this file; quote full diff; state actual numstat.
4) PASS/FAIL.

## Checks
php -l; numstat <=80; diff quoted; PASS/FAIL.

## Prohibitions
No other files, no tests, no network, no commit/push, no secrets.

## Fail condition
Syntax error, >80 lines, unrelated change, missing outputs.

## Roadmap
- [ ] Quote applyStatusEnums anchors
- [ ] Apply 5b+5c and verify php -l and numstat
