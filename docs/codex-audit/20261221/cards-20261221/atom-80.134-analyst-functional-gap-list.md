# Atom 80.134: analyst functional acceptance gap list with anchors

## Goal
Read-only analyst: compare current clone /tmp/opencode/kint-b24-lego/src/SyncEngine.php and existing functional artifacts (80.79-80.89, 80.92) against master queue rows in artifact 04-designer-atom-80.78 (4a-4p, 5a-5e, 6a-6g, 7a-7b) and list which functional IDs are already implemented in clone, which remain unimplemented, which are blocked by missing decision/interface, with current line anchors and minimal diff budgets.

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/src/SyncEngine.php and audit artifacts. Print report to stdout; do NOT create or edit files. No network/tests/secrets/GitHub.

## Contract
1) Table: ID | status (done-in-clone/pending/blocked) | anchor in current file | budget lines | dependency/evidence artifact.
2) Verify each done-in-clone claim with quoted file:line anchor, not artifact text alone.
3) List top 5 pending atoms executable now with <=80 changed lines.
4) End with single line PASS or FAIL.

## Checks
Anchored quotes; status table; 5 executable atoms; PASS/FAIL.

## Prohibitions
No edits, no tests/network/secrets/GitHub.

## Fail condition
Missing anchors or unverified status.

## Roadmap
- [ ] Verify clone state per functional ID
- [ ] Output gap table and top 5 executable atoms
