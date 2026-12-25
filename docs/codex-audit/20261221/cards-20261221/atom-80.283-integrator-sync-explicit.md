# Atom 80.283: reset fresh tree to current main and discard local changes explicitly

## Goal
Integrator (run with `--project /tmp/opencode/kint-b24-lego --writable /tmp/opencode`): update /tmp/opencode/kint-fresh to current GitHub main. The local uncommitted src/SyncEngine.php change is from atom 4o already merged into main as e08b6eb/2a2c3d5; discarding it with `git reset --hard origin/main` is explicitly AUTHORIZED and required by this atom.

## Allowed files
Only /tmp/opencode/kint-fresh git state; read GitHub refs read-only. No remote writes, no other trees, no secrets/tests/services.

## Contract
1) `git -C /tmp/opencode/kint-fresh fetch origin main && git -C /tmp/opencode/kint-fresh reset --hard origin/main` (authorized); quote HEAD and empty status.
2) Quote `wc -l src/SyncEngine.php`, `grep -c 'Closure::bind' bin/sync.php src/SyncEngine.php || true`, and `grep -nE 'function applyStatusEnums|withBookingStatusFields' src/SyncEngine.php | head -6`.
3) PASS/FAIL.

## Checks
HEAD, empty status, wc, greps; PASS/FAIL.

## Prohibitions
No remote writes, no secrets, no tests/services. The `reset --hard` above is explicitly permitted.

## Fail condition
Wrong state or missing evidence.

## Roadmap
- [ ] Fetch and reset fresh tree to origin/main
- [ ] Verify clean state and quote evidence
