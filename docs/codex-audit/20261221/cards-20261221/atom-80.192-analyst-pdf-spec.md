# Atom 80.192: exact specs for PDF atoms 6a-6f

## Goal
Read-only analyst: on /tmp/opencode/kint-fresh (main 298d4e3), produce exact current-state map and minimal patch plans for PDF atoms 6a-6f per 80.78 lines 68-74 and 80.134: attachment evidence contract (6a), metadata read (6c), pure decision confirmed/absent/unknown (6d), exact command confirmation (6e), recovery (6f); note 6b blocked. For each: files, exact anchors in src/SyncEngine.php, src/CrmLookup.php, bin/probe.php, src/TimelineComments.php, required new file if any, <=80-line estimate, dependencies, and what can be implemented now without new interfaces.

## Allowed files
Read-only /tmp/opencode/kint-fresh/**, audit artifacts 80.78, 80.134, 06-analyst-atom-80.150*. Print report; do NOT edit files, no network/tests/secrets/services.

## Contract
1) Quote anchors with real line numbers; mark present/missing/blocked.
2) Provide exact diff plans for executable atoms; state what needs architecture decision.
3) Risk and reviewer checks.

## Checks
Quoted anchors; per-atom plan; PASS/FAIL completeness.

## Prohibitions
No edits, no tests, no network, no secrets.

## Fail condition
Missing anchors or unverified claims.

## Roadmap
- [ ] Quote on-disk PDF anchors
- [ ] Produce executable list and patch plans
