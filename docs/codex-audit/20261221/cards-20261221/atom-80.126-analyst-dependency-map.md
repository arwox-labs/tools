# Atom 80.126: dependency map for stage-8 transfer groups

## Goal
Read-only analyst: for /tmp/opencode/kint-b24-lego/src/SyncEngine.php measure current line ranges of groups from artifact 80.98 (1..13) and list for each group every SyncEngine private property/method/helper it references outside its own range, to feed the 80.125 wiring decision.

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/src/SyncEngine.php, src/ProductRowReader.php, src/ProductRowWriter.php. Print the complete report to stdout; do NOT create or edit files (sandbox read-only). No tests/services/network/secrets.

## Contract
1) Quote wc -l and give a compact table: group id, current start-end lines, net lines, external dependencies (names + kind property/method).
2) Flag which dependencies are shared mutable state (pendingWrites, pendingBatchStates, store, lazy, b24, config, caches) and which are pure helpers.
3) Identify 3 groups with smallest dependency surface and highest line count suitable for first transfer.
4) End with single line PASS or FAIL.

## Checks
Measured wc -l, table with anchors, PASS/FAIL.

## Prohibitions
No edits, no tests/services/network, no secrets.

## Fail condition
Missing table or unverified line numbers.

## Roadmap
- [ ] Measure current group ranges
- [ ] List external dependencies and rank first transfer candidates
