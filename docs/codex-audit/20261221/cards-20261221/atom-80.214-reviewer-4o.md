# Atom 80.214: offline reviewer for atom 4o PR

## Goal
Offline reviewer (§83): review 4o PR snapshot (artifacts 09-integrator-atom-80.213, 07-builder-atom-80.212, analyst 80.189). Verify diff changes only: payment processor return no longer added to $failures; call unconditional in same condition with $repairPayments force; finally flush result added to $failures; lock/limit/rotation/single pass unchanged; CI tied to exact head passes; single file src/SyncEngine.php <=80 lines.

## Allowed files
Read-only artifacts 09-integrator-atom-80.213*.md, 07-builder-atom-80.212*.md, 06-analyst-atom-80.189*.md. Print report; no edits, no network, no tests, no secrets.

## Contract
1) Quote PR number/head/base, CI lines, tied check-run head_sha/conclusion, hashes, full diff.
2) Verify behavior preservation and error accounting intent; flag blocking defects.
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
