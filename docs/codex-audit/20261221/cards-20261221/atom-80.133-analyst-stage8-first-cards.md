# Atom 80.133: analyst ready builder cards from 80.122 and 80.123

## Goal
Read-only analyst: extract from PASS artifacts 06-analyst-atom-80.122-analyst-transfer-g13.md and 06-analyst-atom-80.123-analyst-transfer-g1.md the builder-ready transfer cards for groups BatchReconciliation and RegistryBookingSync; verify each card fits allowlisted exception (SyncEngine.php + destination <=800 changed lines per file), quote current anchors in /tmp/opencode/kint-b24-lego/src/SyncEngine.php, and confirm destination names and target paths.

## Allowed files
Read-only audit dir artifacts 80.122/80.123 and /tmp/opencode/kint-b24-lego/src/SyncEngine.php, bin/codesize-transfer-allowlist.txt. Print report to stdout; do NOT create or edit files. No network/tests/secrets/GitHub.

## Contract
1) Quote PASS verdict and card details from both artifacts.
2) Re-verify current line ranges and wc -l of SyncEngine.php; compute changed-line budget per file including wiring and dismiss/flag if >800 or if destination not in allowlist.
3) Output two compact builder cards (Goal, Allowed files, Contract, Checks, Prohibitions, Fail condition, Roadmap >=2 unchecked items) ready for builder role; state whether allowlist must be extended first (quote bin/codesize-transfer-allowlist.txt).
4) End with single line PASS or FAIL.

## Checks
Quoted sources, anchors, budget arithmetic, two complete cards, PASS/FAIL.

## Prohibitions
No edits, no tests/network/secrets/GitHub.

## Fail condition
Missing quotes, budget >800 unflagged, or missing PASS/FAIL.

## Roadmap
- [ ] Verify 80.122/80.123 cards against current anchors
- [ ] Output builder-ready cards and verdict
