# Atom 80.170: map billing recalc marker atoms (80.87/80.88/4o) on main f0961bdf

## Goal
Read-only analyst: in the canonical main project /root/workspaces/projects/clients/sanatory-avto/kint-b24 (at main f0961bdf, read-only), map the exact code for accepted atoms 80.87 (`billing:recalc:v1` marker written before ACK), 80.88 (syncPayments recalc consumption) and atom 4o described in artifact 06-analyst-atom-80.134-analyst-functional-gap-list.md. Return whether each criterion is already present, missing or partial with exact file:line anchors, and the exact minimal <=80-line single-file (src/SyncEngine.php) change if self-contained.

## Allowed files
Read-only: /root/workspaces/projects/clients/sanatory-avto/kint-b24/src/**, /root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.134-analyst-functional-gap-list.md, 07-builder-atom-80.87*, 07-builder-atom-80.88*, /tmp/opencode/kint-fresh/bin/codex-role? no. Print report to stdout; do NOT create or edit files, no network/GitHub, no tests, no secrets, no services/DB.

## Contract
1) Quote current main HEAD line if accessible (`git -C ... log -1 --oneline` read-only) and grep/grep -n anchors in src/SyncEngine.php for: processPaymentsForBooking signature, forceRecalc or recalc parameter/usage, billing:recalc marker writes/reads, syncPayments.
2) For atoms 80.87, 80.88, 4o state present/missing/partial with exact line numbers and matched snippets.
3) Give exact minimal change plan for each missing atom fitting one file src/SyncEngine.php with <=80 changed lines total and no new public SyncEngine methods; note dependencies.
4) End with PASS if this is a complete read-only map (not whether implementation done).

## Checks
Quoted anchors; present/missing table; PASS/FAIL for analysis completeness.

## Prohibitions
No edits, no tests, no network, no secrets, no services/DB.

## Fail condition
Missing anchors, guesses without quotes, or missing verdict.

## Roadmap
- [ ] Read 80.134/80.87/80.88 artifacts and grep main SyncEngine anchors
- [ ] Produce present/missing table with exact line-change plan
