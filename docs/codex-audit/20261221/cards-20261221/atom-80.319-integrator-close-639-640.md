# Atom 80.319: close superseded PRs #639 and #640

## Goal
Integrator: close open PR #639 (5b+5c) and PR #640 (5a) as superseded by rebuilt PRs after 4h/4i; no branch deletion, no merge.

## Allowed files
GitHub PR #639 and #640 (arwoxbx24/kint-b24) only. No local edits/other PRs/tests/secrets.

## Contract
1) Quote both PR states.
2) `gh pr close 639 --repo arwoxbx24/kint-b24 --comment "Superseded: rebuilt as v3 after 4h+4i."` and `gh pr close 640 --repo arwoxbx24/kint-b24 --comment "Superseded: rebuilt after 4h+4i."`.
3) Quote resulting states. PASS/FAIL.

## Checks
Both CLOSED; PASS/FAIL.

## Prohibitions
No merge, no branch deletion, no other PRs, no secrets.

## Fail condition
Not CLOSED or command error.

## Roadmap
- [ ] Check PR states
- [ ] Close both and quote states
