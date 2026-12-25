# Atom 80.287: offline reviewer for atom 5a PR

## Goal
Offline reviewer (§83): review 5a PR snapshot using artifacts in /root/workspaces/tools/docs/codex-audit/20261221/: 09-integrator-atom-80.286*.md (has tied check-runs with head_sha), 07-builder-atom-80.285*.md, 04-designer-atom-80.284*.md, 04-designer-atom-80.206*.md, 06-analyst-atom-80.190*.md. Verify paymentEnumLabel, queuePaymentProjection with enumOnly, processPaymentsForBooking wiring, Store confirmation key, no new public methods, <=80 lines single file; CI check-run head_sha == PR head and success.

## Allowed files
Read-only artifacts listed above. Print report; no edits/network/tests/secrets.

## Contract
1) Quote PR number/head/base, check-run head_sha/conclusion, hashes, full diff.
2) Verify semantics and no extra hunk; flag any regression or missing dependency as blocking if it breaks behavior.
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
