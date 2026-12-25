# Atom 80.125: design wiring for stage-8 transfer destinations

## Goal
Designer (Astra) architecture decision: define the concrete wiring pattern that lets stage-8 transfer destinations (e.g. ContactSync, BookingSyncFlow, SearchDocSync, DealProjection, BatchReconciliation, etc.) call SyncEngine private helpers/state while preserving behavior and keeping the allowlisted exception (2 files SyncEngine.php + destination, <=800 changed lines per file). Inspect existing ProductRowReader.php / ProductRowWriter.php and how SyncEngine injects them; inspect artifacts 80.98 and 80.114-80.123.

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/src/** and docs/plans/20261214-syncengine-split.md. Print the complete report to stdout; do NOT create or edit files (sandbox is read-only; stdout is captured). No tests/services/network/secrets.

## Contract
1) Quote current wiring pattern of ProductRowReader/ProductRowWriter (constructor args or public methods) with file:line.
2) Decide 1 pattern for all transfers: constructor collaborator interfaces vs public methods on SyncEngine; specify exactly how moved methods access private state (getters/closures/services), include allowed API names and how to avoid widening scope/duplicating state.
3) Give ordered transfer sequence (which group first so later transfers gain from earlier) with PR count to reach <=1500 lines from current ~6394, and budget rule per PR.
4) Give rewritten rules for analyst/builder transfer cards (how to measure added+deleted budget including wiring, what counts as blocker).
5) End with single line PASS or FAIL and list any owner/architect decision still missing.

## Checks
Quoted anchors; concrete pattern; transfer order with line arithmetic; PASS/FAIL line.

## Prohibitions
No edits, no tests/services/network, no secrets, no commits.

## Fail condition
No concrete pattern, unverified numbers, or missing PASS/FAIL line.

## Roadmap
- [ ] Quote existing reader/writer wiring and group dependencies
- [ ] Output wiring pattern, transfer order, budget rule and verdict
