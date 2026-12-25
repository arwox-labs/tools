# Atom 80.225: sync fresh tree to main after 4o merge

## Goal
Integrator (run with `--project /tmp/opencode/kint-b24-lego --writable /tmp/opencode`): update /tmp/opencode/kint-fresh to current GitHub main after 4o merge and confirm clean base.

## Allowed files
Only /tmp/opencode/kint-fresh git state; read GitHub refs read-only. No remote writes, no other trees, no secrets/tests/services.

## Contract
1) `git -C /tmp/opencode/kint-fresh fetch origin main && git reset --hard origin/main`; quote HEAD and empty status.
2) Verify 4o change present: `grep -n 'flushBatches' src/SyncEngine.php | head -8` showing `$failures += $this->flushBatches();`; quote `wc -l src/SyncEngine.php`.
3) PASS/FAIL.

## Checks
HEAD, clean status, grep evidence; PASS/FAIL.

## Prohibitions
No remote writes, no secrets, no tests/services.

## Fail condition
Wrong state or missing evidence.

## Roadmap
- [ ] Fetch/reset fresh tree to current main
- [ ] Verify 4o presence and quote
