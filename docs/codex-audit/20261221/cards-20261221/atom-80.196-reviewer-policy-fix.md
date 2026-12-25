# Atom 80.196: offline reviewer for check.sh git-grep fix

## Goal
Offline reviewer (§83): review policy PR snapshot (artifacts 09-integrator-atom-80.195, 07-builder-atom-80.194). Verify the only change is replacing `git grep -Fqx -e "$transfer_destination" "$base" -- bin/codesize-transfer-allowlist.txt` with `git show "$base:bin/codesize-transfer-allowlist.txt" | grep -Fxq -e "$transfer_destination"` preserving exact-line semantics and script behavior; CI tied to exact head passes; base 298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67; single file bin/check.sh 1/1 lines.

## Allowed files
Read-only audit artifacts 09-integrator-atom-80.195*.md, 07-builder-atom-80.194*.md. Print report; do NOT edit files, no network/GitHub, no tests, no secrets.

## Contract
1) Quote PR number/head/base, CI lines, tied check-run head_sha/conclusion, hashes, full diff.
2) Verify no security weakening, semantics preserved, bash quoting safe.
3) Final line exactly: REVIEW: sha=<head> verdict=PASS rc=0 OR ...verdict=FAIL rc=1 with decisive reason.

## Checks
Quoted tied evidence; exact REVIEW line.

## Prohibitions
No edits, no network, no tests, no secrets.

## Fail condition
Malformed REVIEW, wrong sha, or PASS with blocking defect.

## Roadmap
- [ ] Verify diff and CI tie with quoted evidence
- [ ] Emit REVIEW line
