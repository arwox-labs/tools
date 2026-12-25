# Atom 80.128: critic review of designer 80.78 master decomposition

## Goal
Critic: review artifact 04-designer-atom-80.78-designer-master-decomposition.md (stage 4-8 queue, stage-8 9-family plan 6396->1416, budget arithmetic, wiring assumptions) for contradictions with the code, owner rules (no test edits, no custom tests, CI gate checks paths/lines for transfer exception, 1 writer), and feasibility of finishing with parallel agents.

## Allowed files
Read-only audit artifacts 80.78, 80.84-80.99, /tmp/opencode/kint-b24-lego/bin/check.sh, .github/workflows/ci.yml, src/SyncEngine.php. Print report to stdout; do NOT create or edit files. No tests/services/network/secrets/GitHub.

## Contract
1) Check arithmetic 4980/1416/84 and 62 PR minimum; quote lines.
2) Identify flaws/omissions (functional atoms 4b-4o not yet implemented, test_sync.php:740 conflict not in CI gate, PHPMD unusedcode, jscpd clones, ratchet interaction with moved classes).
3) Give 5 highest-leverage corrections with exact atoms/cards needed next.
4) End with single line PASS or FAIL.

## Checks
Quoted anchors; arithmetic check; 5 concrete corrections; PASS/FAIL.

## Prohibitions
No edits, no tests/services/network/secrets.

## Fail condition
Missing quotes or generic critique.

## Roadmap
- [ ] Verify arithmetic and code contradictions
- [ ] List prioritized corrections and verdict
