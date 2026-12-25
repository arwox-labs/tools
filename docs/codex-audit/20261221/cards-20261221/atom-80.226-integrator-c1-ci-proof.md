# Atom 80.226: collect tied CI proof for C1 PR #634

## Goal
Integrator: read-only GitHub query binding PR #634 (head d02f2ef83d874ab98548fea5a11fdce4edf2a0b3) CI result to exact head SHA. No merge or edit.

## Allowed files
GitHub read-only arwoxbx24/kint-b24 PR #634; artifacts 09-integrator-atom-80.218*.md, 10-reviewer-atom-80.219*.md. No writes/merge/tests/secrets.

## Contract
1) `gh pr view 634 --repo arwoxbx24/kint-b24 --json number,state,headRefOid,baseRefOid,mergeable` quote verbatim.
2) `gh pr checks 634 --repo arwoxbx24/kint-b24` quote verbatim.
3) `gh api repos/arwoxbx24/kint-b24/commits/d02f2ef83d874ab98548fea5a11fdce4edf2a0b3/check-runs` with jq projection `{total_count, check_runs:[.check_runs[]|{name, head_sha, status, conclusion, id, html_url}]}` quote fully; confirm head_sha equals d02f2ef83d874ab98548fea5a11fdce4edf2a0b3 and conclusion success.
4) Confirm `gh pr diff 634 --name-only` == src/Store.php; quote.
5) End PASS if tied evidence printed else FAIL.

## Checks
Verbatim tied check-runs output; PASS/FAIL.

## Prohibitions
No writes/merge/tests/secrets/network beyond gh read.

## Fail condition
Head mismatch or missing check-runs.

## Roadmap
- [ ] Query PR #634 and exact-head check-runs
- [ ] Quote tied evidence and verdict
