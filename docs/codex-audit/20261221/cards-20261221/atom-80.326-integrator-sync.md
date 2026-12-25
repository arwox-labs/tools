# Atom 80.326: reset fresh tree to current main (explicit discard)

## Goal
Integrator (run with `--project /tmp/opencode/kint-b24-lego --writable /tmp/opencode`): update /tmp/opencode/kint-fresh to current GitHub main. Local uncommitted changes are from work already superseded or merged; reset --hard explicitly AUTHORIZED.

## Allowed files
Only /tmp/opencode/kint-fresh git state; read GitHub refs read-only. No remote writes, no other trees, no secrets/tests/services.

## Contract
1) Run `git -C /tmp/opencode/kint-fresh fetch origin main` then `git -C /tmp/opencode/kint-fresh reset --hard origin/main` (explicitly authorized); quote HEAD and empty status.
2) Quote `wc -l src/SyncEngine.php` and `grep -c 'Closure::bind' src/SyncEngine.php bin/sync.php || true` (zero matches is normal, NOT a failure).
3) PASS on: HEAD equals origin/main, status empty, evidence quoted. A zero grep count is NOT a failure.
4) PASS/FAIL.

## Checks
HEAD equals origin/main, clean status, wc quoted; PASS/FAIL.

## Prohibitions
No remote writes, no secrets, no tests/services. The reset --hard is explicitly permitted.

## Fail condition
HEAD differs from origin/main, dirty status, or missing evidence.

## Roadmap
- [ ] Fetch and reset fresh tree to origin/main
- [ ] Verify HEAD equals origin/main, clean status, quote wc
