# Atom 80.402: offline reviewer for updated group 1 transfer PR

## Goal
Offline reviewer: review PR #653 (branch codex/80.396-s8g1-payments) using artifacts in /root/workspaces/tools/docs/codex-audit/20261221/: 09-integrator-atom-80.401*.md (new head, CI tied check-runs, verbatim diff between markers + sha256 + numstat), 07-builder-atom-80.396*.md, 07-builder-atom-80.400*.md (PHPStan fixes), 09-stage8-group1-payment.diff and 09-stage8-group1-engine.diff (drafts), 04-designer-atom-80.207*.md (plan; allowlist includes src/PaymentSync.php). Verify: behavior-preserving move with calls updated; duplicate engine methods removed; by-ref property reads preserve shared-array semantics; 5d and prior group integrations kept; exactly 2 PHP files both allowed; destination <=800 lines; engine net deletion >0; no tests/docs changed; CI success tied to exact head and PHPStan findings from run 50872309526 resolved (4 onlyWritten, 1 alwaysFalse, 2 unused). Cite artifacts; omit duplicate full diff. End with exactly: REVIEW: sha=<head> verdict=PASS rc=0 or ...FAIL rc=1 reason=<code>.

## Allowed files
Read-only artifacts. No edits/network/tests/secrets.

## Contract
1) Quote PR/head/base, CI tie, numstat, fixes.
2) Verify transfer, duplicates removed, limits.
3) Emit exact REVIEW line.

## Checks
Quoted evidence; exact REVIEW line; PASS/FAIL.

## Prohibitions
No edits/network/tests/secrets.

## Fail condition
Malformed REVIEW, wrong sha, blocking defect.

## Roadmap
- [ ] Verify updated diff against design and PHPStan fixes
- [ ] Emit REVIEW line
