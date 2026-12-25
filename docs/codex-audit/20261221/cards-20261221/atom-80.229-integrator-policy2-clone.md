# Atom 80.229: clone main for allowlist policy PR

## Goal
Integrator (run with `--project /tmp/opencode/proj-p2 --writable /tmp/opencode`): clone GitHub arwoxbx24/kint-b24 main into new dir /tmp/opencode/kint-policy2 on branch codex/80-policy-allowlist, clean status.

## Allowed files
Create only /tmp/opencode/kint-policy2. No remote writes, no other trees/PRs, no secrets/tests/services.

## Contract
1) If dir exists stop and report.
2) Clone main single-branch; checkout -b codex/80-policy-allowlist; quote HEAD, origin/main, empty status.
3) Quote `cat bin/codesize-transfer-allowlist.txt` and `grep -n 'grep -Fxq' bin/check.sh`.
4) PASS/FAIL.

## Checks
SHA, clean, anchors; PASS/FAIL.

## Prohibitions
No remote writes, no other trees/secrets/tests.

## Fail condition
Existing dir, clone error, dirty.

## Roadmap
- [ ] Clone main into kint-policy2
- [ ] Branch and verify anchors
