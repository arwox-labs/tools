# Atom 339: offline reviewer for 5a PR

## Goal
Offline reviewer (§83): review 5a PR snapshot using artifacts in /root/workspaces/tools/docs/codex-audit/20261221/: 09-integrator-atom-338*.md (tied check-runs), 07-builder-atom-80.337*.md, 04-designer-atom-80.327*.md, 04-designer-atom-80.206*.md. Verify payment enum delivery/retry semantics, confirmed state key, 4h+4i on main resolves A->B->A blocker; <=80 lines single file; CI tied head_sha == PR head and success.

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
