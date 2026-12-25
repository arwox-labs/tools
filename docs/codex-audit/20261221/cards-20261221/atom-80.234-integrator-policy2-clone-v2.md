# Atom 80.234: clone main via SSH for allowlist policy PR

## Goal
Integrator (run with `--project /tmp/opencode/proj-p2 --writable /tmp/opencode`): clone `git@github.com:arwoxbx24/kint-b24.git` (SSH URL, not HTTPS) main into new dir /tmp/opencode/kint-policy2 on branch codex/80-policy-allowlist, clean status.

## Allowed files
Create only /tmp/opencode/kint-policy2. No remote writes, no other trees/PRs, no secrets/tests/services.

## Contract
1) If dir exists stop and report.
2) `git clone --branch main --single-branch git@github.com:arwoxbx24/kint-b24.git /tmp/opencode/kint-policy2`; quote output; `git -C /tmp/opencode/kint-policy2 checkout -b codex/80-policy-allowlist`.
3) Quote HEAD, origin/main, empty status, `cat bin/codesize-transfer-allowlist.txt`, `grep -n 'grep -Fxq' bin/check.sh`.
4) PASS/FAIL.

## Checks
Clone output, SHA, clean status, anchors; PASS/FAIL.

## Prohibitions
No remote writes, no other trees/secrets/tests.

## Fail condition
Existing dir, clone error, dirty.

## Roadmap
- [ ] Clone main via SSH into kint-policy2
- [ ] Branch and verify anchors
