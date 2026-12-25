# Atom 80.129: analyst PR splitting of clone functional changes

## Goal
Read-only analyst: inspect /tmp/opencode/kint-b24-lego working tree vs origin/main (git diff --numstat and hunks for src/SyncEngine.php, src/ProductRowWriter.php, bin/check.sh) and split accumulated changes (atoms 80.79,80.80,80.81,80.83,80.87,80.88,80.89,80.92,80.91,80.102) into minimum PRs conforming to bin/check.sh --policy limits: 1 PHP file <=80 changed lines OR SyncEngine.php + allowlisted destination <=800 changed lines each (allowlist currently src/ProductRowWriter.php).

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/**. Print report to stdout; do NOT create or edit files. No network/secrets/GitHub.

## Contract
1) Quote `git status --porcelain` and `git diff --numstat HEAD -- src/SyncEngine.php src/ProductRowWriter.php bin/check.sh`.
2) List contiguous hunks by current line ranges and atom attribution, compute changed-line count per hunk.
3) Propose PR grouping PR-1..PR-n each within policy limit, with file list, hunk set, expected changed lines; flag hunks that must wait for allowlist update or policy merge.
4) State whether one combined SyncEngine+ProductRowWriter PR can include all functional atoms within 800 lines, and whether that violates policy intent.
5) End with single line PASS or FAIL.

## Checks
Quoted numstat, hunk sums, PR groups within limits, PASS/FAIL.

## Prohibitions
No edits, no tests/services/network/secrets.

## Fail condition
Missing numbers or group over limit unflagged.

## Roadmap
- [ ] Measure and attribute clone hunks
- [ ] Propose policy-compliant PR grouping and verdict
