# Atom 80.132: offline reviewer for policy PR #628 snapshot

## Goal
Offline reviewer (§83): review PR #628 snapshot from artifact 09-integrator-atom-80.113-integrator-policy-pr.md (base 68710ffb6a90995f87b1887e72b913e6af8e2603, head a7997b3fd887b5c09e47d341e8bcbb90b3ff5764, files bin/check.sh 42/3 and bin/codesize-transfer-allowlist.txt 1/0, CI test pass 25s) for correctness against contracts 80.91+80.102 and remaining risk P1 from critic 80.124. Confirm default limits/tests policy unchanged and no bypass introduced by this diff.

## Allowed files
Read-only /root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.113-integrator-policy-pr.md, 03-critic-atom-80.124-critic-policy-harden-review.md, 07-builder-atom-80.91-builder-policy-exception.md, 07-builder-atom-80.102-builder-policy-harden.md, /tmp/opencode/kint-b24-lego/bin/check.sh. Print report to stdout; do NOT create or edit files. No network/GitHub/tests/secrets.

## Contract
1) Quote the head SHA, base SHA, CI line and both sha256 pairs from 80.113 artifact.
2) Inspect the diff lines; verify default 1-file/<=80 limit, tests/ change ban, policy mixing, allowlist checked at base, regular blob check, and allowlisted pair <=800 logic match 80.91/80.102.
3) State residual P1 intent risk and whether it blocks merge (yes/no with reason).
4) Last line must be exactly: REVIEW: sha=<head> verdict=PASS rc=0  OR  REVIEW: sha=<head> verdict=FAIL rc=1 (plus 1-line reason above it).

## Checks
Quoted hashes/CI/diff; final REVIEW line matches exact format.

## Prohibitions
No edits, no network/GitHub, no tests, no secrets.

## Fail condition
Missing REVIEW line, wrong sha, or PASS with blocking defect.

## Roadmap
- [ ] Quote snapshot evidence and inspect diff against contracts
- [ ] Emit REVIEW line
