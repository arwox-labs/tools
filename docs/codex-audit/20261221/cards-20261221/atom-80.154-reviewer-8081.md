# Atom 80.154: offline reviewer for atom 80.81 PR

## Goal
Offline reviewer (§83): review PR snapshot from artifact 09-integrator-atom-80.153*.md for atom 80.81 (+4/-0 SyncEngine.php). Verify diff matches artifact 07-builder-atom-80.152 (flush invoices + unconfirmed check inserted before processPaymentsForBooking, second flush preserved, no other change), CI green on exact head, hashes and base/main correct.

## Allowed files
Read-only audit artifacts 09-integrator-atom-80.153*.md, 07-builder-atom-80.152*.md, 07-builder-atom-80.81-builder-syncbooking-order.md. Print report to stdout; do NOT create or edit files. No network/GitHub/tests/secrets.

## Contract
1) Quote head SHA, base SHA, CI line, hashes, full diff.
2) Verify behavior preservation and placement; flag any extra hunk.
3) State residual risk; final line exactly: REVIEW: sha=<head> verdict=PASS rc=0 OR REVIEW: sha=<head> verdict=FAIL rc=1 (reason above).

## Checks
Quoted evidence; exact REVIEW line.

## Prohibitions
No edits, no network/GitHub, no tests, no secrets.

## Fail condition
Malformed/missing REVIEW line, wrong sha, or PASS with blocking defect.

## Roadmap
- [ ] Quote snapshot and verify diff
- [ ] Emit REVIEW line
