# Atom 80.140: offline reviewer for updated PR #628

## Goal
Offline reviewer (§83): review the updated PR #628 snapshot from artifact 09-integrator-atom-80.139-integrator-pr628-update.md (new head of codex/80-policy-transfer after atom 80.138 checks.sh hardening). Verify P1 defect from 80.132 is mechanically closed: unrelated edits no longer qualify (SyncEngine.php must have net removal and destination additions must cover it), plus all prior checks (default 1-file/<=80 limit, tests ban, policy mixing ban including allowlist, allowlist at base, regular blob at HEAD, pair <=800).

## Allowed files
Read-only audit artifacts 09-integrator-atom-80.139*.md, 07-builder-atom-80.138*.md, 10-reviewer-atom-80.132*.md, 03-critic-atom-80.124*.md, and /tmp/opencode/kint-b24-lego/bin/check.sh. Print report to stdout; do NOT create or edit files. No network/GitHub/tests/secrets.

## Contract
1) Quote new head SHA, CI pass line, hashes from 80.139 artifact.
2) Quote the 80.138 added transfer-intent logic and verify arithmetic: unrelated 2-file edits rejected; genuine move N>=1 lines accepted; edge cases ("-" counts, additions-only destination, deletion-only source) handled.
3) State whether residual risk (e.g. non-behavior-preserving content within matching line counts) blocks merge: yes/no with reason.
4) Last line exactly: REVIEW: sha=<new head> verdict=PASS rc=0  OR  REVIEW: sha=<new head> verdict=FAIL rc=1 (reason line above).

## Checks
Quoted evidence; final exact REVIEW line for new head.

## Prohibitions
No edits, no network/GitHub, no tests, no secrets.

## Fail condition
Missing or malformed REVIEW line, wrong sha, or PASS with open blocking defect.

## Roadmap
- [ ] Quote new snapshot and inspect 80.138 logic
- [ ] Emit REVIEW line for new head
