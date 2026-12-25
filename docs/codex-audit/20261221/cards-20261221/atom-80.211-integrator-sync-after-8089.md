# Atom 80.211: sync fresh tree to main after 80.89 merge

## Goal
Integrator (run with `--project /tmp/opencode/kint-b24-lego --writable /tmp/opencode`): update /tmp/opencode/kint-fresh to current GitHub main after 80.89 merge and confirm clean base.

## Allowed files
Only /tmp/opencode/kint-fresh git state; read GitHub refs read-only. No remote writes, no other trees, no secrets/tests/services.

## Contract
1) `git -C /tmp/opencode/kint-fresh fetch origin main && git reset --hard origin/main`; quote HEAD, empty status.
2) Verify `grep -n 'ProductRowWriter::productRowsSignature' src/SyncEngine.php` shows 2 call sites and old method absent; quote `grep -n 'function productRowsSignature' src/ProductRowWriter.php`.
3) Quote `wc -l src/SyncEngine.php`, PASS/FAIL.

## Checks
HEAD, status, greps, wc -l; PASS/FAIL.

## Prohibitions
No remote writes, no secrets, no tests/services.

## Fail condition
Wrong state, missing grep evidence.

## Roadmap
- [ ] Fetch/reset fresh tree to current main
- [ ] Verify 80.89 present and quote
