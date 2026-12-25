# Atom 80.317: offline reviewer for 5a v3 PR

## Goal
Offline reviewer (§83): review 5a v3 PR snapshot using artifacts in /root/workspaces/tools/docs/codex-audit/20261221/: 09-integrator-atom-80.316*.md (tied check-runs), 07-builder-atom-80.315*.md, 04-designer-atom-80.304*.md, 04-designer-atom-80.206*.md, 10-reviewer-atom-80.287*.md. Verify paymentEnumLabel, queuePaymentProjection enumOnly, processPaymentsForBooking wiring, confirmed state key, and that 4h+4i on main resolves the earlier A->B->A blocker; <=80 lines single file; CI tied head_sha == PR head and success.

## Allowed files
Read-only artifacts listed above. Print report; no edits/network/tests/secrets.

## Contract
1) Quote PR number/head/base, check-run head_sha/conclusion, hashes, full diff.
2) Verify semantics; no earlier blocker remains.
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
