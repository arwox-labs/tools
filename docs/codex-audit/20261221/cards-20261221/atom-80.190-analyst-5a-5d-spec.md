# Atom 80.190: exact specs for status atoms 5a-5d

## Goal
Read-only analyst: on /tmp/opencode/kint-fresh (main 298d4e3), produce exact minimal patch plan for atoms 5a, 5b, 5c, 5d per 80.78 lines 63-66 and 80.134 (payment enum ownership; stage owner; split dictionaries; invoice route single decision). For each: files (E=src/SyncEngine.php, M=src/FieldMapper.php), exact line anchors with quotes, change description, changed-line estimate <=80, dependencies/order, and whether each fits single-file PR (<=80 lines) or needs pairing.

## Allowed files
Read-only /tmp/opencode/kint-fresh/**, audit artifacts 80.78, 80.134, 80.170, 80.123. Print report; do NOT edit files, no network/tests/secrets/services.

## Contract
1) Quote anchors for E:5695, M:306, E:3371, E:3176, E:3251, E:5283, M:723, E:2942 equivalents in current file with real line numbers.
2) Produce patch proposals with exact counts; flag any missing evidence or ambiguity; state what existing code already implements.
3) Recommend packaging (which atoms in one PR) within policy: 1 PHP file <=80 lines, or transfer pair SyncEngine+allowlist destination.

## Checks
Quoted anchors; per-atom diff plan; packaging.

## Prohibitions
No edits, no tests, no network, no secrets.

## Fail condition
Missing anchors or unverified claims.

## Roadmap
- [ ] Quote current anchors for 5a-5d
- [ ] Produce patch proposals and packaging plan
