# Atom 80.376: embed verbatim diff of doc PR #650 for offline review

## Goal
Integrator: run `gh pr view 650 --repo arwoxbx24/kint-b24 --json state,headRefOid,baseRefOid,title` and `gh pr diff 650 --repo arwoxbx24/kint-b24`; write verbatim outputs into report artifact, with the full diff between markers BEGIN PR DIFF and END PR DIFF and `sha256sum` of raw diff text plus `gh pr checks 650` check-runs JSON. This supplies offline reviewers the exact §53 exception wording. No writes to GitHub.

## Allowed files
Read-only GitHub; report artifact only.

## Contract
1) Quote PR state/head/base.
2) Embed verbatim diff between markers + sha256.
3) Quote check-runs JSON tied to head.
4) PASS/FAIL.

## Checks
Diff embedded verbatim, checks tied; PASS/FAIL.

## Prohibitions
No writes/merges/tests/secrets.

## Fail condition
Missing diff or state mismatch.

## Roadmap
- [ ] Fetch PR #650 metadata and diff
- [ ] Embed verbatim diff, sha256, checks
