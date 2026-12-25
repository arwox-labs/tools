# Atom 80.191: exact specs for CLI atoms C1-C7

## Goal
Read-only analyst: on /tmp/opencode/kint-fresh (main 298d4e3), produce exact minimal patch plans for CLI atoms C1-C7 per 80.78 lines 86-90 and 80.134: Store public mapped-refs projection (C1), bin/sync.php remove Closure::bind PDO usage (C2), remaining C3/C4/C6/C7 per plan, and C5 public financial step. Map each to files (src/Store.php, bin/sync.php, src/SyncEngine.php), exact anchors, <=80-line estimates, dependencies and order; identify current state of each anchor in main.

## Allowed files
Read-only /tmp/opencode/kint-fresh/**, docs/plans/20261214-syncengine-split.md, audit artifacts 80.78, 80.134. Print report; do NOT edit files, no network/tests/secrets/services.

## Contract
1) Quote current anchors in bin/sync.php (Closure::bind lines), src/Store.php, src/SyncEngine.php with real line numbers.
2) Per atom C1-C7: present/missing/partial, exact diff plan, changed-line count, dependencies, PR packaging within policy (1 PHP file <=80 or transfer pair).
3) Flag any risks to live sync/runtime and required reviewer checks.

## Checks
Quoted anchors; per-atom plan; PASS/FAIL completeness.

## Prohibitions
No edits, no tests, no network, no secrets.

## Fail condition
Missing anchors or unverified claims.

## Roadmap
- [ ] Quote current CLI/Store anchors
- [ ] Produce per-atom patch plan
