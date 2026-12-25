# Atom 80.260: apply atom 4o on clean main

## Goal
Builder: in /tmp/opencode/kint-fresh/src/SyncEngine.php (clean tree at origin/main) apply atom 4o per /root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.189-analyst-4o-spec.md: in the refreshMappedInvoices callback stop assigning processPaymentsForBooking result and do not add it to $failures; call it unconditionally under the same condition passing $repairPayments as before; in finally replace `$this->flushBatches();` with `$failures += $this->flushBatches();`. Keep lock/limit/rotation/single pass unchanged. Locate anchors by grep. No commit/push.

## Allowed files
Only /tmp/opencode/kint-fresh/src/SyncEngine.php; read-only artifact /root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.189-analyst-4o-spec.md.

## Contract
1) Quote fresh anchors with line numbers.
2) Apply minimal change (about +2/-5); no unrelated edit.
3) php -l src/SyncEngine.php exit 0; git diff --numstat HEAD <=80 changed lines, only this file; quote full diff; state actual numstat.
4) PASS/FAIL.

## Checks
php -l; numstat <=80; diff quoted; PASS/FAIL.

## Prohibitions
No other files, no tests, no network, no commit/push, no secrets.

## Fail condition
Syntax error, >80 lines, unrelated change, missing outputs.

## Roadmap
- [ ] Quote anchors and apply 4o
- [ ] Verify php -l and numstat
