# Atom 80.207: stage-8 destination files, allowlist policy PR and batch plan

## Goal
Designer: on main 298d4e3 (/tmp/opencode/kint-fresh, wc -l src/SyncEngine.php) convert 80.125 13 groups into an executable transfer plan: for each group name destination file src/<Module>.php, exact methods/symbols and current line ranges to move, constructor/dependency wiring into SyncEngine (private typed closures only, no new public methods), estimated changed lines; batch into PRs each <=800 changed lines per file with engine net deletion >0 and destination additions >= net deletion; list all destination paths for bin/codesize-transfer-allowlist.txt policy PR; note ordering and behavioral risks.

## Allowed files
Read-only /tmp/opencode/kint-fresh/**, artifacts 80.125, 80.78, 80.159, 80.123, bin/check.sh, bin/codesize-transfer-allowlist.txt. Print report; no edits, no tests, no network, no secrets.

## Contract
1) Table: group, destination file, symbols+line spans, est lines, batch number.
2) Exact allowlist file contents for policy PR (one path per line).
3) Per-batch arithmetic proving policy compliance; risks.
4) End single line PASS/FAIL.

## Checks
Quoted anchors/ranges; allowlist text; batch arithmetic; PASS/FAIL.

## Prohibitions
No edits, no tests, no network, no secrets.

## Fail condition
Missing destination names or failing batch arithmetic.

## Roadmap
- [ ] Map 13 groups to destination files and batches
- [ ] Output allowlist and compliance arithmetic
