# Atom 80.136: analyst verify 80.131 cards for 4l/4n/4o

## Goal
Read-only analyst: read artifact 06-analyst-atom-80.131-analyst-stage4-remaining-cards.md (FAIL or PASS), verify its proposed builder cards for atoms 4l, 4n, 4o against current /tmp/opencode/kint-b24-lego/src/SyncEngine.php anchors and line budgets <=80 changed lines, fix any anchor/id collisions, and output final ready cards with unique IDs 80.140, 80.141, 80.142.

## Allowed files
Read-only audit artifact 80.131 and /tmp/opencode/kint-b24-lego/src/SyncEngine.php. Print report to stdout; do NOT create or edit files. No network/tests/secrets/GitHub.

## Contract
1) Quote 80.131 verdict and each card's anchors/budget; check against current code lines (quote).
2) For 4l, 4n, 4o each give full card: Goal, Allowed files (src/SyncEngine.php only), Contract with exact current anchors, Checks (php -l + grep anchor), Prohibitions, Fail condition, Roadmap 2 unchecked items; compute additions+deletions <=80.
3) Flag dependencies on unmerged clone changes and on policy PR #628.
4) End with single line PASS or FAIL.

## Checks
Quoted anchors; three cards with budget <=80; PASS/FAIL.

## Prohibitions
No edits, no tests/network/secrets/GitHub.

## Fail condition
Missing anchors, budget >80, or missing PASS/FAIL.

## Roadmap
- [ ] Verify 80.131 anchors against current file
- [ ] Output final cards 80.140-80.142 and verdict
