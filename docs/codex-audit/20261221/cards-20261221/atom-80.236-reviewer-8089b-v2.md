# Atom 80.236: re-review 80.89 transfer PR #635 with base allowlist proof

## Goal
Offline reviewer (§83): re-review PR #635 (head e8c3f70778b78086a2ed433ec0c4dbc9f513eed6) with new proof 09-integrator-atom-80.235 showing (a) base d169ce4 allowlist contains exact line src/ProductRowWriter.php, (b) check-run head_sha == e8c3f707... success, (c) compare 2 files with add/del counts. Earlier review 80.209 found only that allowlist proof gap.

## Allowed files
Read-only artifacts 09-integrator-atom-80.235*.md, 80.208*.md, 07-builder-atom-80.185*.md, 07-builder-atom-80.89*.md, 10-reviewer-atom-80.209*.md. Print report; no edits/network/tests/secrets.

## Contract
1) Quote PR number/head/base, base allowlist content, tied check-run head_sha/conclusion, compare file stats, hashes, full diff from 208.
2) Verify move-only behavior and policy arithmetic (engine net deletion 14>0, dest additions 14>=14, <=800 each).
3) Final line exactly: REVIEW: sha=e8c3f70778b78086a2ed433ec0c4dbc9f513eed6 verdict=PASS rc=0 OR ...FAIL rc=1 reason.

## Checks
Quoted tied evidence; exact REVIEW line.

## Prohibitions
No edits/network/tests/secrets.

## Fail condition
Malformed REVIEW, wrong sha, or PASS with blocking defect.

## Roadmap
- [ ] Verify allowlist/CI/diff evidence
- [ ] Emit REVIEW line
