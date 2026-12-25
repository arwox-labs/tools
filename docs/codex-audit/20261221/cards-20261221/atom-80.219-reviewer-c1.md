# Atom 80.219: offline reviewer for atom C1 PR

## Goal
Offline reviewer (§83): review C1 PR snapshot (artifacts 09-integrator-atom-80.218, 07-builder-atom-80.217, analyst 80.204). Verify Store::getMappedDealRefs added exactly (same SQL/entity='deal', PDO::FETCH_COLUMN, no ORDER BY), 8/0 lines single file src/Store.php, no other change; CI tied to exact head passes; base current main.

## Allowed files
Read-only artifacts 09-integrator-atom-80.218*.md, 07-builder-atom-80.217*.md, 06-analyst-atom-80.204*.md. Print report; no edits, no network, no tests, no secrets.

## Contract
1) Quote PR number/head/base, CI lines, tied check-run head_sha/conclusion, hashes, full diff.
2) Verify semantics and no extra change.
3) Final line exactly: REVIEW: sha=<head> verdict=PASS rc=0 OR ...FAIL rc=1 with reason.

## Checks
Quoted evidence; exact REVIEW line.

## Prohibitions
No edits, no network, no tests, no secrets.

## Fail condition
Malformed REVIEW, wrong sha, or PASS with blocking defect.

## Roadmap
- [ ] Verify diff/CI with quoted evidence
- [ ] Emit REVIEW line
