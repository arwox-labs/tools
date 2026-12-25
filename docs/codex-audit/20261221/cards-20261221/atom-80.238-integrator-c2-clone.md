# Atom 80.238: clone main (with C1) for C2 work

## Goal
Integrator (run with `--project /tmp/opencode/proj-c2 --writable /tmp/opencode`): clone `git@github.com:arwoxbx24/kint-b24.git` main into new dir /tmp/opencode/kint-c2 on branch codex/80.c2-cli-store-refs, clean status. Prerequisite: C1 PR #634 merged (main contains Store::getMappedDealRefs).

## Allowed files
Create only /tmp/opencode/kint-c2. No remote writes, no other trees/PRs, no secrets/tests/services.

## Contract
1) If dir exists stop and report.
2) Clone main single-branch via SSH; checkout -b codex/80.c2-cli-store-refs; quote HEAD, origin/main, empty status.
3) Quote `grep -n 'getMappedDealRefs' /tmp/opencode/kint-c2/src/Store.php` and `sed -n '335,350p' /tmp/opencode/kint-c2/bin/sync.php`; PASS only if method present and Closure::bind block still present in bin/sync.php.
4) PASS/FAIL.

## Checks
Clone output, SHA, clean status, anchors; PASS/FAIL.

## Prohibitions
No remote writes, no other trees/secrets/tests.

## Fail condition
Existing dir, clone error, dirty, C1 absent.

## Roadmap
- [ ] Clone main via SSH into kint-c2
- [ ] Branch and verify C1/C2 anchors
