# Atom 80.256: offline reviewer for atom 4o PR

## Goal
Offline reviewer (§83): review 4o PR snapshot using artifacts 09-integrator-atom-80.255*.md, 07-builder-atom-80.244*.md and 07-builder-atom-80.260*.md, 06-analyst-atom-80.189*.md in /root/workspaces/tools/docs/codex-audit/20261221/. Verify diff changes only two hunks: payment processor result no longer assigned/added to $failures and call unconditional under same condition; finally adds flush result to $failures; lock/limit/rotation/single pass unchanged; CI check-run head_sha == PR head and success; single file <=80 lines.

## Allowed files
Read-only artifacts listed above. Print report; no edits/network/tests/secrets.

## Contract
1) Quote PR number/head/base, check-run head_sha/conclusion, hashes, full diff.
2) Verify semantics and no extra hunk.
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
