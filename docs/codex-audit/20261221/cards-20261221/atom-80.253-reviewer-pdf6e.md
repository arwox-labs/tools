# Atom 80.253: offline reviewer for executable PDF patch PR

## Goal
Offline reviewer (§83): review PDF patch PR snapshot (artifacts 09-integrator-atom-80.252, 07-builder-atom-80.251, analyst 80.205). Verify attached only with positive commentId and non-empty FILES; pending preserved on missing alias/error/no ID; alias/result pairing exact; <=80 lines single file; no claim of full 6e closure; CI check-run head_sha == PR head and success.

## Allowed files
Read-only artifacts 09-integrator-atom-80.252*.md, 07-builder-atom-80.251*.md, 06-analyst-atom-80.205*.md. Print report; no edits/network/tests/secrets.

## Contract
1) Quote PR number/head/base, check-run head_sha/conclusion, hashes, full diff.
2) Verify semantics and reviewer checks listed in 80.205 line 74.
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
