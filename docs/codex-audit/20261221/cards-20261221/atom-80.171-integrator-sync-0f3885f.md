# Atom 80.171: sync fresh tree to main 0f3885f

## Goal
Integrator (run with `--project /tmp/opencode/kint-b24-lego --writable /tmp/opencode`): update /tmp/opencode/kint-fresh to GitHub main 0f3885f020fb3ebec1b1aae3ed74f2b20907219c (PR #630 squash merged) and confirm clean base.

## Allowed files
Only /tmp/opencode/kint-fresh local git state; read GitHub refs read-only. No remote writes, no commits/pushes, no other trees, no DB/PM2/Bitrix24, no secrets, no tests.

## Contract
1) `git -C /tmp/opencode/kint-fresh status --porcelain`; expected only ` M src/SyncEngine.php` (batch1 80.92+80.80+80.83 changes now merged as PR #630). If other changes, stop and report.
2) `git -C /tmp/opencode/kint-fresh fetch origin main`; verify `git -C /tmp/opencode/kint-fresh rev-parse origin/main` == 0f3885f020fb3ebec1b1aae3ed74f2b20907219c.
3) `git -C /tmp/opencode/kint-fresh reset --hard origin/main`; quote new HEAD, clean status.
4) Quote `wc -l src/SyncEngine.php`, `git -C /tmp/opencode/kint-fresh log -1 --oneline`, and grep confirming batch1 markers (`new ProductRowWriter|invoicePayload|acceptance:` in src/SyncEngine.php — whatever batch1 added; quote 3 matching lines).
5) PASS only if clean and SHA matches.

## Checks
Quoted SHA, clean status, wc -l, markers; PASS/FAIL.

## Prohibitions
No remote writes, no other trees, no secrets, no service/DB/tests.

## Fail condition
Wrong SHA, dirty status, unexpected local changes.

## Roadmap
- [ ] Check status and fetch main 0f3885f
- [ ] Reset fresh tree and verify clean base
