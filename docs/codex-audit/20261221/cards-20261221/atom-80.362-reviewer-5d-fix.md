# Atom 80.362: offline reviewer for fixed 5d PR

## Goal
Offline reviewer: review fixed 5d PR using artifacts 09-integrator-atom-80.361*.md (tied check-runs, full diff), 07-builder-atom-80.360*.md, 10-reviewer-atom-80.271-reviewer-5d-abs.md (previous blockers), 04-designer-atom-80.206*.md, 09-integrator-atom-80.340*.md (5a merge on base). Independently inspect complete diff. Verify both findings fixed: (1) STAGE_ID assigned only when stage !== null and (creatingDeal || bookingStatusXmlId(ticket)!=='UNKNOWN'); (2) stageForBooking stays inside try/catch preserving bookingStatusProjectionFailed, recordStatusRetry and warn; 5a payment enum on base; <=80 lines single file; CI tied head_sha == PR head success. Cite artifact paths; omit duplicate full diff. End with exactly: REVIEW: sha=<head> verdict=PASS rc=0 or ...FAIL rc=1 reason=<code>.

## Allowed files
Read-only artifacts listed. No edits/network/tests/secrets.

## Contract
1) Quote PR number/head/base, check-run head_sha/conclusion, hashes, diff reference.
2) Verify criteria incl. both findings.
3) Emit exact REVIEW line.

## Checks
Quoted evidence, exact REVIEW line; PASS/FAIL.

## Prohibitions
No edits/network/tests/secrets.

## Fail condition
Malformed REVIEW, wrong sha, blocking defect.

## Roadmap
- [ ] Verify criteria with cited evidence
- [ ] Emit REVIEW line
