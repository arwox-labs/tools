# Atom 80.280: collect exact-head CI proof for PR #637

## Goal
Integrator: read-only GitHub queries binding PR #637 (branch codex/80.c2-cli-store-refs) CI to its exact head SHA. No merge/edit.

## Allowed files
GitHub read-only arwoxbx24/kint-b24 PR #637; artifacts 09-integrator-atom-80.245*.md in /root/workspaces/tools/docs/codex-audit/20261221/. No writes/merge/tests/secrets.

## Contract
1) `gh pr view 637 --repo arwoxbx24/kint-b24 --json number,state,headRefOid,baseRefOid,mergeable` quote verbatim; record HEAD.
2) `gh pr checks 637 --repo arwoxbx24/kint-b24` quote verbatim.
3) `gh api repos/arwoxbx24/kint-b24/commits/<HEAD>/check-runs` with jq projection `{total_count, check_runs:[.check_runs[]|{name, head_sha, status, conclusion, id, html_url}]}` quote fully; confirm head_sha equals <HEAD> and conclusion success.
4) `gh pr diff 637 --name-only` quote; confirm bin/sync.php only.
5) PASS only if tied evidence printed else FAIL.

## Checks
Verbatim tied check-runs output; PASS/FAIL.

## Prohibitions
No writes/merge/tests/secrets/network beyond gh read.

## Fail condition
Head mismatch or missing check-runs.

## Roadmap
- [ ] Query PR #637 and exact-head check-runs
- [ ] Quote tied evidence and verdict
