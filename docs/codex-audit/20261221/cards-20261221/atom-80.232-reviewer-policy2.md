# Atom 80.232: offline reviewer for allowlist policy PR

## Goal
Offline reviewer: review allowlist PR snapshot (artifacts 09-integrator-atom-80.231, 07-builder-atom-80.230, designer 80.207). Verify file equals the 14-path list exactly, one file +13/0, no check.sh or other change, CI tied check-run head_sha matches PR head and success.

## Allowed files
Read-only artifacts 09-integrator-atom-80.231*.md, 07-builder-atom-80.230*.md, 04-designer-atom-80.207*.md. Print report; no edits/network/tests/secrets.

## Contract
1) Quote PR number/head/base, check-run head_sha/conclusion, hashes, diff.
2) Compare 14 paths with 80.207 list.
3) Final line exactly: REVIEW: sha=<head> verdict=PASS rc=0 OR ...FAIL rc=1 reason.

## Checks
Quoted evidence; exact REVIEW line.

## Prohibitions
No edits/network/tests/secrets.

## Fail condition
Malformed REVIEW, wrong sha, or PASS with blocking defect.

## Roadmap
- [ ] Verify allowlist/diff/CI
- [ ] Emit REVIEW line
