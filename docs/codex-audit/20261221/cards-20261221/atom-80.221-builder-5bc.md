# Atom 80.221: apply atoms 5b + 5c (status owner and split dictionaries)

## Goal
Builder: in /tmp/opencode/kint-fresh/src/SyncEngine.php (current main after 4o) implement atoms 5b+5c per analyst 80.190: 5b — keep applyStatusEnums (call ~E:3248, method ~E:3359) responsible only for stage and booking enum; remove $invoiced/$paid parameters and payment-enum computing/writing block (~E:3372-3378), update contract comment; 5c — at ~E:3249 retry condition check only booking enum dictionary; keep creatingDeal fallback (~E:3239). Quote exact current anchors before editing. No commit/push.

## Allowed files
Only /tmp/opencode/kint-fresh/src/SyncEngine.php; read-only artifact 06-analyst-atom-80.190-analyst-5a-5d-spec.md.

## Contract
1) Quote current anchors around applyStatusEnums call/method and retry condition with real line numbers.
2) Apply minimal change matching 5b/5c descriptions; do not implement 5a/5d; no unrelated edit.
3) php -l src/SyncEngine.php exit 0; git diff --numstat HEAD <=80 changed lines; quote full diff; only this file modified.
4) PASS/FAIL with counts.

## Checks
php -l; numstat; diff quoted; PASS/FAIL.

## Prohibitions
No other files, no tests, no GitHub, no services/DB, no secrets, no commit/push.

## Fail condition
Syntax error, >80 lines, unrelated change, missing outputs.

## Roadmap
- [ ] Quote applyStatusEnums anchors
- [ ] Apply 5b+5c and verify php -l/numstat
