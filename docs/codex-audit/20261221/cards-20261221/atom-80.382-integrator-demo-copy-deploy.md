# Atom 80.382: deploy main 925c7768 to demo tree by file copy and restart worker

## Goal
Integrator: git fetch/checkout of main 925c77685dba1f6d360d8960eb09e0a01fa3ec18 is blocked by read-only .git in sandbox, so deploy by content. In /tmp/opencode clone or update a worktree to exact origin/main 925c7768 (`git clone` or `git init`+`git fetch origin main` in /tmp/opencode/kint-deploy is allowed). Then copy tracked files of commit 925c7768 (list via `git ls-tree -r --name-only 925c7768`) from that clone into demo tree /root/workspaces/projects/clients/sanatory-avto/kint-b24, overwriting only those paths and never deleting untracked/demo-local files (`*.env`, state DBs, secrets). Quote `git -C /root/.../kint-b24 status --porcelain | head` and `php -l src/SyncEngine.php`. Restart worker: `pm2 restart kint-b24-sync`, confirm `pm2 jlist` shows online, wait up to 90s for one tick, then quote the last fresh log lines of the worker showing execution on the new code (timestamp, counts, requests). If pm2 restart is denied by sandbox, report verbatim and PASS only if files deployed and php -l clean, marking restart as FAIL. Read-only on KINT.

## Allowed files
/tmp/opencode/kint-deploy, demo tree tracked files, pm2 restart of kint-b24-sync only; logs read-only. No code edits, no tests, no secrets, no KINT writes, no force.

## Contract
1) Confirm clone at 925c7768 (`git rev-parse HEAD`).
2) Copy tracked files to demo tree; quote status and php -l.
3) Restart worker; quote pm2 status and fresh tick lines.
4) PASS/FAIL.

## Checks
Exact SHA files in demo tree, php -l clean, worker online, fresh tick quoted; PASS/FAIL.

## Prohibitions
No git writes in demo tree, no deletion of untracked files, no other processes, no secrets, no KINT writes.

## Fail condition
SHA mismatch, php -l error, worker offline without explanation.

## Roadmap
- [ ] Build exact 925c7768 source in /tmp/opencode/kint-deploy
- [ ] Copy tracked files, restart worker, quote live tick evidence
