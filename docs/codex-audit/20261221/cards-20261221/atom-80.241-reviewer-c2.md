# Atom 80.241: offline reviewer for atom C2 PR

## Goal
Offline reviewer (§83): review C2 PR snapshot (artifacts 09-integrator-atom-80.240, 07-builder-atom-80.239, analyst 80.204). Verify the Closure::bind block removed and replaced with `$refs = $store->getMappedDealRefs();`, all other lines (total/count, null-skip, dry-run, summary) unchanged, 1 added / 7 deleted, single file bin/sync.php; CI check-run head_sha equals PR head and conclusion success.

## Allowed files
Read-only artifacts 09-integrator-atom-80.240*.md, 07-builder-atom-80.239*.md, 06-analyst-atom-80.204*.md. Print report; no edits/network/tests/secrets.

## Contract
1) Quote PR number/head/base, check-run head_sha/conclusion, hashes, full diff.
2) Verify semantics and no extra hunk.
3) Final line exactly: REVIEW: sha=<head> verdict=PASS rc=0 OR ...FAIL rc=1 reason.

## Checks
Quoted tied evidence; exact REVIEW line.

## Prohibitions
No edits/network/tests/secrets.

## Fail condition
Malformed REVIEW, wrong sha, or PASS with blocking defect.

## Roadmap
- [ ] Verify diff/CI with quoted evidence
- [ ] Emit REVIEW line
