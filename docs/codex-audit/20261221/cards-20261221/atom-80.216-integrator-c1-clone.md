# Atom 80.216: clone main for C1 work

## Goal
Integrator (run with `--project /tmp/opencode/proj-c1 --writable /tmp/opencode`): clone GitHub arwoxbx24/kint-b24 main into new dir /tmp/opencode/kint-c1 on branch codex/80.c1-store-projection, clean status. Do not touch kint-fresh, kint-policy, kint-b24-lego or live tree.

## Allowed files
Create only /tmp/opencode/kint-c1. No remote writes, no other trees, no secrets/tests/services.

## Contract
1) If /tmp/opencode/kint-c1 exists stop and report.
2) `git clone --branch main --single-branch git@github.com:arwoxbx24/kint-b24.git /tmp/opencode/kint-c1`; `git -C /tmp/opencode/kint-c1 checkout -b codex/80.c1-store-projection`.
3) Quote HEAD, origin/main, empty status, `grep -n 'getMappedDeals' /tmp/opencode/kint-c1/src/Store.php | head -3`, `sed -n '676,684p' /tmp/opencode/kint-c1/src/Store.php`.
4) PASS/FAIL.

## Checks
Clone output, SHA, clean status, anchors; PASS/FAIL.

## Prohibitions
No remote writes, no other trees, no secrets/tests.

## Fail condition
Existing dir, clone error, dirty status.

## Roadmap
- [ ] Clone main into kint-c1
- [ ] Branch and verify anchors
