# Atom 80.398: offline reviewer for group 1 transfer PR

## Goal
Offline reviewer: review the group 1 transfer PR using artifacts in /root/workspaces/tools/docs/codex-audit/20261221/: 09-integrator-atom-80.397*.md (PR number/head/base, CI tied check-runs, verbatim diff between markers + sha256 + numstat), 07-builder-atom-80.396*.md, 09-stage8-group1-payment.diff and 09-stage8-group1-engine.diff (drafts), 04-designer-atom-80.207*.md (plan; allowlist includes src/PaymentSync.php). Verify: behavior-preserving move (methods removed from engine and present in new class, calls updated, 5d and prior group integrations kept); exactly 2 PHP files (src/SyncEngine.php + src/PaymentSync.php) both allowed; destination <=800 lines; engine net deletion >0; no tests/docs changed; CI success tied to exact head. Cite artifacts; omit duplicate full diff. End with exactly: REVIEW: sha=<head> verdict=PASS rc=0 or ...FAIL rc=1 reason=<code>.

## Allowed files
Read-only artifacts. No edits/network/tests/secrets.

## Contract
1) Quote PR/head/base, CI tie, numstat.
2) Verify transfer and limits.
3) Emit exact REVIEW line.

## Checks
Quoted evidence; exact REVIEW line; PASS/FAIL.

## Prohibitions
No edits/network/tests/secrets.

## Fail condition
Malformed REVIEW, wrong sha, blocking defect.

## Roadmap
- [ ] Verify PR diff against design and limits
- [ ] Emit REVIEW line
