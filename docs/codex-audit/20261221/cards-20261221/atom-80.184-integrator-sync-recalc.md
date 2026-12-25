# Atom 80.184: sync fresh tree to main 298d4e3

## Goal
Integrator (run with `--project /tmp/opencode/kint-b24-lego --writable /tmp/opencode`): update /tmp/opencode/kint-fresh to GitHub main 298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67 (recalc PR 80.183 merged) and confirm clean base.

## Allowed files
Only /tmp/opencode/kint-fresh local git state; read GitHub refs read-only. No remote writes, no commits/pushes, no other trees, no DB/PM2/Bitrix24, no secrets, no tests.

## Contract
1) `git -C /tmp/opencode/kint-fresh status --porcelain`; expected only a modified src/SyncEngine.php now merged as recalc PR. If other changes, stop and report.
2) `git -C /tmp/opencode/kint-fresh fetch origin main`; verify origin/main == 298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67.
3) `git -C /tmp/opencode/kint-fresh reset --hard origin/main`; quote HEAD and empty status.
4) Quote `wc -l src/SyncEngine.php` and grep confirming recalc marker present (`billing:recalc:v1`).
5) PASS only if clean and SHA matches.

## Checks
Quoted SHA, clean status, wc -l, marker grep; PASS/FAIL.

## Prohibitions
No remote writes, no other trees, no secrets, no service/DB/tests.

## Fail condition
Wrong SHA, dirty status, unexpected changes.

## Roadmap
- [ ] Check status and fetch main 298d4e3
- [ ] Reset fresh tree and verify clean base
