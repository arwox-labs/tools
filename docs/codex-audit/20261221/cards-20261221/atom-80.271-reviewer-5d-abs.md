# Atom 80.271: offline reviewer for atom 5d PR

## Goal
Offline reviewer (§83): review 5d PR snapshot using artifacts in /root/workspaces/tools/docs/codex-audit/20261221/: 09-integrator-atom-80.270*.md, 07-builder-atom-80.269*.md, 04-designer-atom-80.206*.md, 06-analyst-atom-80.190*.md. Verify withBookingStatusFields ownership, UNKNOWN existing deal STAGE_ID excluded, includeBookingEnum behavior, invoice path has no payment enum, callers/signature preserved, <=80 lines single file; CI check-run head_sha == PR head and success.

## Allowed files
Read-only artifacts listed above. Print report; no edits/network/tests/secrets.

## Contract
1) Quote PR number/head/base, check-run head_sha/conclusion, hashes, full diff.
2) Verify 5d.1-5d.3 semantics and no extra hunk.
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
