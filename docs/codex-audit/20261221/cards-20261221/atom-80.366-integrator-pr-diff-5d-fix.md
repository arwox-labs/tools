# Atom 80.366: capture PR #649 diff for independent review

## Goal
Integrator: fetch `gh pr diff 649 --repo arwoxbx24/kint-b24` (head f0e70f1e, base f98196cc) and write its verbatim output into the report artifact between markers BEGIN PR DIFF / END PR DIFF, plus quote `sha256sum` of that raw diff text, PR state/head/base, and line counts (+37/-42 expected). This gives the offline reviewer the exact published diff to compare with the builder diff. No merges, no writes to GitHub.

## Allowed files
Read-only GitHub; artifact report only.

## Contract
1) Quote PR state/head/base from gh pr view.
2) Embed verbatim diff between BEGIN PR DIFF and END PR DIFF markers.
3) Quote sha256 of raw diff text and numstat.
4) PASS/FAIL.

## Checks
Diff embedded verbatim, sha256 quoted; PASS/FAIL.

## Prohibitions
No merge/push/edits to repo, no tests/secrets.

## Fail condition
Diff missing/truncated or PR state mismatch.

## Roadmap
- [ ] Fetch PR diff and embed verbatim
- [ ] Quote sha256 and numstat
