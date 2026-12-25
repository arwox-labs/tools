# Atom 80.182: offline re-review of fixed recalc PR

## Goal
Offline reviewer (§83): re-review recalc PR after fix 80.180 using artifacts 09-integrator-atom-80.181, 07-builder-atom-80.180, 10-reviewer-atom-80.174 (previous blocking defect), 07-builder-atom-80.88. Verify: marker `billing:recalc:v1:<dealId>:<encoded ref>` saved 'pending' only after confirmed B24 success and before ackOutbox in mixed path; billing-only path saves before ack; failures never save marker; syncPayments consumes marker (force recalc, clear only after confirmed flush); CI tied to exact new head passes; base 0f3885f; single file src/SyncEngine.php <=80 changed lines.

## Allowed files
Read-only audit artifacts listed above. Print report; do NOT edit files, no network/GitHub, no tests, no secrets.

## Contract
1) Quote PR number, NEW head SHA, base, CI lines, tied check-run head_sha/conclusion, hashes, full diff.
2) Verify each ordering requirement with quoted diff lines; confirm previous defect fixed; flag any other blocking defect.
3) Final line exactly: REVIEW: sha=<new head> verdict=PASS rc=0 OR ...verdict=FAIL rc=1 with decisive reason.

## Checks
Quoted tied evidence; exact REVIEW line.

## Prohibitions
No edits, no network, no tests, no secrets.

## Fail condition
Malformed REVIEW, wrong sha, or PASS with blocking defect.

## Roadmap
- [ ] Verify diff ordering against defect and quote evidence
- [ ] Emit REVIEW line
