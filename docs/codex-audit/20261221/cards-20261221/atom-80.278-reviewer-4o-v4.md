# Atom 80.278: offline reviewer for PR #638 (4o) with tied CI proof

## Goal
Offline reviewer (§83): review PR #638 (head e08b6ebb52c054238252866e53b19d79bfc0ba8b). Use artifacts in /root/workspaces/tools/docs/codex-audit/20261221/: 09-integrator-atom-80.277*.md (tied CI proof), 09-integrator-atom-80.213*.md, 07-builder-atom-80.260*.md, 07-builder-atom-80.244*.md, 06-analyst-atom-80.189*.md. Verify two hunks only; reliable behavior; tied check-run head_sha equals e08b6ebb52c054238252866e53b19d79bfc0ba8b and conclusion success; single file <=80 lines.

## Allowed files
Read-only artifacts listed above. Print report; no edits/network/tests/secrets.

## Contract
1) Quote PR number/head/base, check-run head_sha/conclusion from 80.277, hashes, full diff.
2) Verify semantics and no extra hunk.
3) Final line exactly: REVIEW: sha=e08b6ebb52c054238252866e53b19d79bfc0ba8b verdict=PASS rc=0 OR ...FAIL rc=1 reason.

## Checks
Quoted tied evidence; exact REVIEW line.

## Prohibitions
No edits/network/tests/secrets.

## Fail condition
Malformed REVIEW, wrong sha, or PASS with blocking defect.

## Roadmap
- [ ] Verify diff/CI with quoted evidence
- [ ] Emit REVIEW line
