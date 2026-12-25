# Atom 80.320: sync fresh tree before 4h/4i/5a

## Goal
Integrator (run with `--project /tmp/opencode/kint-b24-lego --writable /tmp/opencode`): update /tmp/opencode/kint-fresh to current GitHub main with explicit authorized reset --hard.

## Allowed files
Only /tmp/opencode/kint-fresh git state; read GitHub refs read-only. No remote writes/other trees/secrets/tests/services.

## Contract
1) `git -C /tmp/opencode/kint-fresh fetch origin main && git -C /tmp/opencode/kint-fresh reset --hard origin/main` (authorized); quote HEAD and empty status.
2) Quote `wc -l src/SyncEngine.php` and `git log -1 --oneline`.
3) PASS/FAIL.

## Checks
HEAD, clean status, wc; PASS/FAIL.

## Prohibitions
No remote writes, no secrets, no tests/services. The reset --hard is explicitly permitted.

## Fail condition
Wrong state or missing evidence.

## Roadmap
- [ ] Fetch and reset fresh tree to origin/main
- [ ] Verify clean state and quote evidence
