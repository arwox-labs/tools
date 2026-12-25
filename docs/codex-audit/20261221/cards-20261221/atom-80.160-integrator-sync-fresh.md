# Atom 80.160: sync fresh tree to new main f0961bdf

## Goal
Integrator: update /tmp/opencode/kint-fresh to GitHub main f0961bdfd10b5ed4150b316f3bf5e50b1cd1ab20 (PR #629 squash merged) and confirm clean base. Do not touch main project or clone /tmp/opencode/kint-b24-lego.

## Allowed files
Only /tmp/opencode/kint-fresh local git worktree; read GitHub refs read-only. No remote writes, no commits/pushes, no other trees, no DB/PM2/Bitrix24, no secrets, no tests.

## Contract
1) In /tmp/opencode/kint-fresh: `git status --porcelain`; expected only modification from delivered 80.81 (src/SyncEngine.php +4). If other unexpected changes, stop and report.
2) `git fetch origin main`; verify `git rev-parse origin/main` == f0961bdfd10b5ed4150b316f3bf5e50b1cd1ab20.
3) `git reset --hard origin/main`; quote new `git rev-parse HEAD` and clean status.
4) Quote `wc -l src/SyncEngine.php`, `git log -1 --oneline`, and confirm 80.81 hunk present (grep for `booking[$kintId] has` line).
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
