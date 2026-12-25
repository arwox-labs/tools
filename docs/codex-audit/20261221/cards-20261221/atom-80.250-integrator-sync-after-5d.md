# Atom 80.250: sync fresh tree to current main

## Goal
Integrator (run with `--project /tmp/opencode/kint-b24-lego --writable /tmp/opencode`): update /tmp/opencode/kint-fresh to current GitHub main via fetch+reset --hard and confirm clean base.

## Allowed files
Only /tmp/opencode/kint-fresh git state; read GitHub refs read-only. No remote writes, no other trees, no secrets/tests/services.

## Contract
1) `git -C /tmp/opencode/kint-fresh fetch origin main && git -C /tmp/opencode/kint-fresh reset --hard origin/main`; quote HEAD and empty status.
2) Quote `wc -l src/SyncEngine.php`, `grep -c 'Closure::bind' bin/sync.php src/SyncEngine.php` and `grep -n 'withBookingStatusFields' src/SyncEngine.php | head -4`.
3) PASS/FAIL.

## Checks
HEAD, clean status, wc, greps; PASS/FAIL.

## Prohibitions
No remote writes, no secrets, no tests/services.

## Fail condition
Wrong state or missing evidence.

## Roadmap
- [ ] Fetch/reset fresh tree to current main
- [ ] Verify state and quote evidence
