# Atom 80.204: patch-ready diffs for CLI atoms C1 and C2

## Goal
Read-only analyst: from artifact 06-analyst-atom-80.191-analyst-cli-spec.md and main 298d4e3 (/tmp/opencode/kint-fresh), produce exact unified diffs for C1 (Store public mapped-refs projection) and C2 (bin/sync.php remove Closure::bind PDO usage) with exact file paths, line anchors, changed-line counts and behavior-preservation notes. State whether each fits one-file <=80-line PR; list any required follow-up atoms C3-C7 changes to C1/C2 call sites.

## Allowed files
Read-only /tmp/opencode/kint-fresh/**, audit artifacts 80.191, 80.78, 80.134. Print report; do NOT edit files, no network/tests/secrets/services.

## Contract
1) Quote anchors in src/Store.php and bin/sync.php with real line numbers.
2) Provide unified diff text for C1 and C2; count changed lines each file.
3) Identify which other CLI bind lines remain (338/416/442) and required atom C3-C7 mapping.

## Checks
Quoted anchors; diffs with counts; PASS/FAIL completeness.

## Prohibitions
No edits, no tests, no network, no secrets.

## Fail condition
Missing anchors or non-applicable diffs.

## Roadmap
- [ ] Quote C1/C2 anchors
- [ ] Output exact diffs and counts
