# Atom 80.174: offline reviewer for recalc marker PR

## Goal
Offline reviewer (§83): review recalc marker PR snapshot (artifacts 09-integrator-atom-80.173, 07-builder-atom-80.172, 07-builder-atom-80.87, 07-builder-atom-80.88). Verify diff contains only 80.87+80.88 behavior as in accepted clone artifacts, CI tied to exact head SHA passes, base 0f3885f020fb3ebec1b1aae3ed74f2b20907219c, single file src/SyncEngine.php <=80 changed lines.

## Allowed files
Read-only audit artifacts 09-integrator-atom-80.173*.md, 07-builder-atom-80.172*.md, 07-builder-atom-80.87*.md, 07-builder-atom-80.88*.md. Print report to stdout; do NOT create or edit files. No network/GitHub/tests/secrets.

## Contract
1) Quote PR number/head/base, CI lines, check-run head_sha/conclusions, hashes, full diff.
2) Verify marker semantics: write 'pending' after B24 success before ackOutbox; read===pending forces recalc; clear '' only after confirmed flush; failures don't clear; no unrelated hunk.
3) Final line exactly: REVIEW: sha=<head> verdict=PASS rc=0 OR ...verdict=FAIL rc=1 with decisive reason above.

## Checks
Quoted tied evidence; exact REVIEW line.

## Prohibitions
No edits, no network/GitHub, no tests, no secrets.

## Fail condition
Malformed/missing REVIEW, wrong sha, or PASS with blocking defect.

## Roadmap
- [ ] Quote snapshot with tied CI and verify diff
- [ ] Emit REVIEW line
