# Atom 80.160b: sync fresh tree to main f0961bdf (project must be kint-b24-lego)

## Goal
Integrator: run with `--project /tmp/opencode/kint-b24-lego --writable /tmp/opencode` (NOT project=/tmp/opencode/kint-fresh, whose .git was mounted read-only in 80.160). Update /tmp/opencode/kint-fresh to GitHub main f0961bdfd10b5ed4150b316f3bf5e50b1cd1ab20 and confirm clean base.

## Allowed files
Only /tmp/opencode/kint-fresh local git state; read GitHub refs read-only. No remote writes, no commits/pushes, no other trees, no DB/PM2/Bitrix24, no secrets, no tests.

## Contract
1) `git -C /tmp/opencode/kint-fresh status --porcelain`; expected only ` M src/SyncEngine.php` (4-line 80.81 change already merged as PR #629). If other changes, stop and report.
2) `git -C /tmp/opencode/kint-fresh fetch origin main`; verify `git -C /tmp/opencode/kint-fresh rev-parse origin/main` == f0961bdfd10b5ed4150b316f3bf5e50b1cd1ab20.
3) `git -C /tmp/opencode/kint-fresh reset --hard origin/main`; quote new HEAD and clean status.
4) Quote `wc -l src/SyncEngine.php`, `git -C /tmp/opencode/kint-fresh log -1 --oneline`, and grep confirming the 80.81 hunk (`processInvoicesForBooking` followed by flush before `pushStep('payments'`).
5) End with PASS only if clean and SHA matches.

## Checks
Quoted SHA, clean status, wc -l, hunk presence; PASS/FAIL.

## Prohibitions
No remote writes, no other trees, no secrets, no service/DB/tests.

## Fail condition
Wrong SHA, dirty status, missing hunk, or unexpected local changes.

## Roadmap
- [ ] Check status and fetch main f0961bdf
- [ ] Reset fresh tree, verify clean base and 80.81 presence
