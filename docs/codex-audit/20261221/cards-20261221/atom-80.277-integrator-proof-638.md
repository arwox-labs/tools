# Atom 80.277: collect exact-head CI proof for PR #638

## Goal
Integrator: read-only GitHub queries binding PR #638 (head e08b6ebb52c054238252866e53b19d79bfc0ba8b) CI to exact head SHA. No merge/edit.

## Allowed files
GitHub read-only arwoxbx24/kint-b24 PR #638; artifacts 09-integrator-atom-80.213*.md in /root/workspaces/tools/docs/codex-audit/20261221/. No writes/merge/tests/secrets.

## Contract
1) `gh pr view 638 --repo arwoxbx24/kint-b24 --json number,state,headRefOid,baseRefOid,mergeable` quote verbatim.
2) `gh pr checks 638 --repo arwoxbx24/kint-b24` quote verbatim.
3) `gh api repos/arwoxbx24/kint-b24/commits/e08b6ebb52c054238252866e53b19d79bfc0ba8b/check-runs` with jq projection `{total_count, check_runs:[.check_runs[]|{name, head_sha, status, conclusion, id, html_url}]}` quote fully; confirm head_sha equals e08b6ebb52c054238252866e53b19d79bfc0ba8b and conclusion success.
4) `gh pr diff 638 --name-only` quote; confirm src/SyncEngine.php only.
5) PASS only if tied evidence printed else FAIL.

## Checks
Verbatim tied check-runs output; PASS/FAIL.

## Prohibitions
No writes/merge/tests/secrets/network beyond gh read.

## Fail condition
Head mismatch or missing check-runs.

## Roadmap
- [ ] Query PR #638 and exact-head check-runs
- [ ] Quote tied evidence and verdict
