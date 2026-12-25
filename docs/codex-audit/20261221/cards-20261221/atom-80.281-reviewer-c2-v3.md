# Atom 80.281: offline reviewer for PR #637 (C2) with tied CI proof

## Goal
Offline reviewer (§83): review PR #637. Use artifacts in /root/workspaces/tools/docs/codex-audit/20261221/: 09-integrator-atom-80.280*.md (tied CI proof), 09-integrator-atom-80.245*.md, 07-builder-atom-80.243*.md, 06-analyst-atom-80.204*.md. Verify Closure::bind block removed and replaced with `$refs = $store->getMappedDealRefs();`, other lines unchanged, diff 1 added / 8 deleted single file bin/sync.php; tied check-run head_sha equals PR head from 80.280 and conclusion success.

## Allowed files
Read-only artifacts listed above. Print report; no edits/network/tests/secrets.

## Contract
1) Quote PR number/head/base, check-run head_sha/conclusion from 80.280, hashes, full diff.
2) Verify semantics and no extra hunk.
3) Final line exactly: REVIEW: sha=<PR head from 80.280> verdict=PASS rc=0 OR ...FAIL rc=1 reason.

## Checks
Quoted tied evidence; exact REVIEW line.

## Prohibitions
No edits/network/tests/secrets.

## Fail condition
Malformed REVIEW, wrong sha, or PASS with blocking defect.

## Roadmap
- [ ] Verify diff/CI with quoted evidence
- [ ] Emit REVIEW line
