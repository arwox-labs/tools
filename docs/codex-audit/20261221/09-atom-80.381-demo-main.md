# Atom 80.381: deploy main 925c7768 to demo stand tree and capture live tick

## Goal
Integrator: verify demo project tree /root/workspaces/projects/clients/sanatory-avto/kint-b24 is on the integration path (quote `git -C ... log --oneline -1`, `git -C ... status --porcelain=v1 --branch`). Fetch origin main and update the tree to commit 925c77685dba1f6d360d8960eb09e0a01fa3ec18 (fast-forward only; if local modifications exist that block it, report them verbatim and stop). Confirm `php -l src/SyncEngine.php` and `git log --oneline -1` equals 925c7768. Restart pm2 process kint-b24-sync (`pm2 restart kint-b24-sync`), confirm `pm2 jlist` shows online, wait for one real sync tick, then quote fresh lines from the worker log showing the tick executed on the new commit (timestamp, counts, requests). Read-only on KINT. Report artifact PASS/FAIL.

## Allowed files
Working tree /root/workspaces/projects/clients/sanatory-avto/kint-b24 (fast-forward update), pm2 restart of kint-b24-sync only; logs read-only. No code edits, no tests, no secrets, no KINT writes.

## Contract
1) Quote before-state (log -1, status).
2) Sync to 925c7768; quote after-state and php -l.
3) Restart worker; quote pm2 status and fresh tick log lines.
4) PASS/FAIL.

## Checks
New SHA in tree, worker online, fresh tick lines quoted; PASS/FAIL.

## Prohibitions
No code edits, no force, no other processes, no secrets, no KINT writes.

## Fail condition
Dirty tree blocking update, worker not online, no fresh tick line.

## Roadmap
- [ ] Verify tree and fast-forward to 925c7768
- [ ] Restart worker and quote fresh tick evidence
