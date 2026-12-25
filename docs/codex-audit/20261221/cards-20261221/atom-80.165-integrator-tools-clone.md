# Atom 80.165: create isolated tools clone for swarm-master work

## Goal
Integrator: clone the contour tools repo to /tmp/opencode/tools-swarm from GitHub (git@github.com:arwox-labs/tools.git) on branch codex/swarm-master at origin/main 80ec4ad5c3f8bc5a6992b37b578ebf59b4a28be0, clean status. Do not touch /root/workspaces/tools working copy or its dirty files.

## Allowed files
Create only /tmp/opencode/tools-swarm (new clone). Read /root/workspaces/tools/bin/codex-role read-only if needed. No remote writes, no push, no PR, no tests, no DB/PM2/Bitrix24, no secrets.

## Contract
1) If /tmp/opencode/tools-swarm exists, stop and report (no deletion).
2) `git clone --branch main --single-branch git@github.com:arwox-labs/tools.git /tmp/opencode/tools-swarm`; quote output.
3) In the clone: `git checkout -b codex/swarm-master`; verify `git rev-parse HEAD` and `git rev-parse origin/main` both = 80ec4ad5c3f8bc5a6992b37b578ebf59b4a28be0; `git status --porcelain` empty.
4) `ls -l bin/codex-role bin/codex-swarm`; quote.
5) End with PASS only if clone clean and SHA matches, else FAIL.

## Checks
Quoted clone SHA, branch, clean status; PASS/FAIL.

## Prohibitions
No remote writes/push/PR, no other trees, no secrets, no DB/services/tests.

## Fail condition
Wrong SHA, dirty status, existing dir, or clone error.

## Roadmap
- [ ] Clone tools repo and create branch codex/swarm-master
- [ ] Verify SHA, clean status and print result
