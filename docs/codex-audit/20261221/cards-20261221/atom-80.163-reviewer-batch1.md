# Atom 80.163: offline reviewer for functional batch1 PR

## Goal
Offline reviewer (§83): review functional batch1 PR snapshot from artifacts 09-integrator-atom-80.162, 07-builder-atom-80.161, 07-builder-atom-80.92/80.80/80.83. Verify diff matches the three accepted atom changes only, CI tied to exact head SHA via check-runs succeeds, base= f0961bdfd10b5ed4150b316f3bf5e50b1cd1ab20, single file src/SyncEngine.php <=80 changed lines.

## Allowed files
Read-only audit artifacts 09-integrator-atom-80.162*.md, 07-builder-atom-80.161*.md, 07-builder-atom-80.80*, 07-builder-atom-80.83*, 07-builder-atom-80.92*, 06-analyst-atom-80.112*.md. Print report to stdout; do NOT create or edit files. No network/GitHub/tests/secrets.

## Contract
1) Quote PR number/head/base, CI lines, check-run head_sha/conclusions, hashes, full diff.
2) Verify only the three atom changes, no unrelated hunk, behavior matches artifacts.
3) Final line exactly: REVIEW: sha=<head> verdict=PASS rc=0 OR ...verdict=FAIL rc=1 with decisive reason above.

## Checks
Quoted tied evidence; exact REVIEW line.

## Prohibitions
No edits, no network/GitHub, no tests, no secrets.

## Fail condition
Malformed/missing REVIEW, wrong sha, or PASS with open blocking defect.

## Roadmap
- [ ] Quote snapshot with tied CI and verify diff
- [ ] Emit REVIEW line
