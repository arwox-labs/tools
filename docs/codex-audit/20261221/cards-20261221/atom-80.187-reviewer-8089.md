# Atom 80.187: offline reviewer for 80.89 transfer PR

## Goal
Offline reviewer (§83): review transfer PR snapshot (artifacts 09-integrator-atom-80.186, 07-builder-atom-80.185, builder 80.89 clone artifact). Verify only move of productRowsSignature from SyncEngine to ProductRowWriter plus switching 2 call sites to ProductRowWriter::productRowsSignature; body identical; policy numbers (engine net deletion 14>0, dest additions 14>=14, each <=800, 2 files, allowlist base has src/ProductRowWriter.php); CI tied to exact head passes; base 298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67.

## Allowed files
Read-only audit artifacts 09-integrator-atom-80.186*.md, 07-builder-atom-80.185*.md, 07-builder-atom-80.89*.md. Print report; do NOT edit files, no network/GitHub, no tests, no secrets.

## Contract
1) Quote PR number/head/base, CI lines, tied check-run head_sha/conclusion, hashes, full diff.
2) Verify behavior preservation (comparison result, manual-row protection untouched), no extra hunk, policy arithmetic.
3) Final line exactly: REVIEW: sha=<head> verdict=PASS rc=0 OR ...verdict=FAIL rc=1 with decisive reason.

## Checks
Quoted tied evidence; exact REVIEW line.

## Prohibitions
No edits, no network, no tests, no secrets.

## Fail condition
Malformed REVIEW, wrong sha, or PASS with blocking defect.

## Roadmap
- [ ] Verify diff and policy numbers with quoted evidence
- [ ] Emit REVIEW line
