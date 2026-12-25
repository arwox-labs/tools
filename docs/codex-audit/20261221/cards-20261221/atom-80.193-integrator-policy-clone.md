# Atom 80.193: create clone for policy git-grep fix

## Goal
Integrator (run with `--project /tmp/opencode/kint-b24-lego --writable /tmp/opencode`): clone GitHub arwoxbx24/kint-b24 main 298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67 into new dir /tmp/opencode/kint-policy on branch codex/80-policy-git-grep, clean status. Do not touch kint-fresh or live tree.

## Allowed files
Create only /tmp/opencode/kint-policy. No remote writes, no other trees, no secrets, no services/DB/tests.

## Contract
1) If /tmp/opencode/kint-policy exists, stop and report.
2) `git clone --branch main --single-branch git@github.com:arwoxbx24/kint-b24.git /tmp/opencode/kint-policy`; quote output; create branch `git -C /tmp/opencode/kint-policy checkout -b codex/80-policy-git-grep`.
3) Verify HEAD and origin/main == 298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67; status clean.
4) Quote `sed -n '84,88p' /tmp/opencode/kint-policy/bin/check.sh` and `git --version`.
5) PASS/FAIL.

## Checks
Clone output, SHA, clean, quoted lines; PASS/FAIL.

## Prohibitions
No remote writes, no other trees, no secrets, no services/tests.

## Fail condition
Wrong SHA, existing dir, clone error.

## Roadmap
- [ ] Clone main 298d4e3 into kint-policy
- [ ] Create branch and verify clean state
