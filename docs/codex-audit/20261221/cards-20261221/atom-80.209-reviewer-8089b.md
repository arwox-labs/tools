# Atom 80.209: offline reviewer for 80.89 transfer PR v2

## Goal
Offline reviewer (§83): review transfer PR snapshot (artifacts 09-integrator-atom-80.208, 07-builder-atom-80.185). Verify only move of productRowsSignature to ProductRowWriter (public static) plus 2 call sites switched; body identical; policy numbers (engine +2/-16 net deletion 14>0; dest +14/0 additions 14>=14; each <=800; 2 files; allowlist has src/ProductRowWriter.php); CI tied to exact head passes; base = new main.

## Allowed files
Read-only artifacts 09-integrator-atom-80.208*.md, 07-builder-atom-80.185*.md, 07-builder-atom-80.89*.md. Print report; no edits, no network, no tests, no secrets.

## Contract
1) Quote PR number/head/base, CI lines, check-run head_sha/conclusion, hashes, full diff.
2) Verify behavior preservation and no extra hunk.
3) Final line exactly: REVIEW: sha=<head> verdict=PASS rc=0 OR ...FAIL rc=1 with reason.

## Checks
Quoted evidence; exact REVIEW line.

## Prohibitions
No edits, no network, no tests, no secrets.

## Fail condition
Malformed REVIEW, wrong sha, or PASS with blocking defect.

## Roadmap
- [ ] Verify diff/policy/CI with quoted evidence
- [ ] Emit REVIEW line
