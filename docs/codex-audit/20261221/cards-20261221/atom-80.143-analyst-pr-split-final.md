# Atom 80.143: final PR split of clone changes

## Goal
Read-only analyst: inspect /tmp/opencode/kint-b24-lego working tree diff vs origin/main (src/SyncEngine.php, src/ProductRowWriter.php, bin/check.sh) and produce the exact final PR split for atoms 80.79,80.80,80.81,80.83,80.87,80.88,80.89,80.92 under the hardened bin/check.sh policy (atom 80.142): default 1 PHP file <=80 changed lines; or approved transfer pair src/SyncEngine.php + destination in base allowlist (currently src/ProductRowWriter.php), both regular blobs, <=800 changed lines each, AND src/SyncEngine.php net deletions >0, destination additions >= net deletions.

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/**. Print full report to stdout; do NOT create or edit files. No tests/services/network/secrets/GitHub.

## Contract
1) Quote git status --porcelain and git diff --numstat HEAD -- src/SyncEngine.php src/ProductRowWriter.php bin/check.sh.
2) Attribute every hunk to atom id with current line ranges and changed-line counts.
3) For each proposed PR: files, hunks, expected changed lines, policy branch satisfied; verify transfer-pair rules where used; flag transfer pair that fails net-deletion/destination-additions rule (e.g. functional additions outweigh deletions) and route those atoms to <=80 single-file PRs.
4) Output exact integrator instruction for PR-1 with branch name, commit message and expected file list.
5) End with single line PASS or FAIL.

## Checks
Quoted numstat; hunk attribution; policy arithmetic; PASS/FAIL.

## Prohibitions
No edits, no tests/network/secrets/GitHub.

## Fail condition
Missing numbers or group over limit unflagged.

## Roadmap
- [ ] Measure and attribute clone hunks
- [ ] Output final policy-compliant PR groups and PR-1 instruction
