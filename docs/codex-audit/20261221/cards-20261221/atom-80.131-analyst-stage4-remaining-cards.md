# Atom 80.131: analyst ready cards for stage-4 atoms 4l, 4n, 4o

## Goal
Read-only analyst: using artifact 04-designer-atom-80.78 (rows 4l, 4n, 4o) and current /tmp/opencode/kint-b24-lego/src/SyncEngine.php (after 80.83/80.87/80.88 edits), produce three ready-to-run builder atom cards (80.132, 80.133, 80.134) with exact current anchors, minimal diff contract, <=80 changed lines per atom, php -l check and no-test-change rule.

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/src/SyncEngine.php, docs/plans/20261214-syncengine-split.md, audit artifact 80.78. Print report to stdout; do NOT create or edit files. No network/secrets/GitHub.

## Contract
1) Quote current anchors for functions touched by 4l (aggregate delivery after invoice ACK), 4n (invoice pass refinement), 4o (repair pass error accounting), noting existing edits 80.83/80.87/80.88.
2) For each card: goal, allowed files (only src/SyncEngine.php), exact change contract, line budget estimate additions+deletions, 1-3 checks (php -l, grep anchors), prohibitions (no tests/edits outside, no DB/network), fail condition, Roadmap with 2 unchecked items.
3) State dependencies between the three and on merged policy/functional PRs.
4) End with single line PASS or FAIL.

## Checks
Quoted anchors; three complete cards; budget <=80 each; PASS/FAIL.

## Prohibitions
No edits, no tests/services/network/secrets.

## Fail condition
Missing anchors/cards or budget >80 unflagged.

## Roadmap
- [ ] Measure anchors for 4l/4n/4o in current clone
- [ ] Write three builder cards and dependency order
