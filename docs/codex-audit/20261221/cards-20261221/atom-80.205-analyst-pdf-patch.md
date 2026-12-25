# Atom 80.205: patch-ready diff for executable PDF atoms

## Goal
Read-only analyst: from artifact 06-analyst-atom-80.192-analyst-pdf-spec.md and main 298d4e3 (/tmp/opencode/kint-fresh), identify PDF atoms executable now without new attachment interface (e.g. 6e exact command confirmation, pending stability) and produce exact unified diffs with file paths, anchors, changed-line counts <=80 single file; list blocked atoms (6a-6d, 6f) and why.

## Allowed files
Read-only /tmp/opencode/kint-fresh/**, artifacts 80.192, 80.78, 80.134. Print report; do NOT edit files, no network/tests/secrets/services.

## Contract
1) Quote current anchors with line numbers for each executable atom.
2) Exact diff text; count lines; note behavior preservation and reviewer checks.
3) Clear blocked list with dependencies.

## Checks
Quoted anchors; diffs with counts; PASS/FAIL completeness.

## Prohibitions
No edits, no tests, no network, no secrets.

## Fail condition
Missing anchors or vague plan.

## Roadmap
- [ ] Quote PDF anchors and classify executable/blocked
- [ ] Output exact diffs for executable atoms
