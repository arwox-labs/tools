# Atom 80.189: exact spec for atom 4o (repair accounting and final flush)

## Goal
Read-only analyst: on main 298d4e3 (/tmp/opencode/kint-fresh working files, line shifts only around 2820), produce exact minimal patch plan (<=80 changed lines, single file src/SyncEngine.php) for atom 4o: keep repairPayments rotation/limit/single full pass; do not add processPaymentsForBooking mixed-purpose return to $failures; count real error and final flushBatches result (current finally discards it). Use 80.78 row 4o, 80.134, 80.170, and fresh code around refreshMappedInvoices (lines ~1715-1790) and syncBooking/syncPayments repair paths.

## Allowed files
Read-only /tmp/opencode/kint-fresh/**, audit artifacts 80.78, 80.134, 80.170. Print report; do NOT edit files, no network/tests/secrets/services.

## Contract
1) Quote fresh code lines with numbers for: refreshMappedInvoices closure, repairPayments paths, processPaymentsForBooking return semantics.
2) Give exact unified diff proposal with net changed line count <=80, preserving lock/flush behavior and error accounting; state assumptions.
3) Name risks and required reviewer checks.

## Checks
Quoted anchors; diff proposal; line count.

## Prohibitions
No edits, no tests, no network, no secrets.

## Fail condition
Missing anchors or vague plan.

## Roadmap
- [ ] Quote current repair/accounting lines
- [ ] Produce <=80-line diff proposal
