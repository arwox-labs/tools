# Atom 80.145: analyst allowlist destinations from 80.125 table

## Goal
Read-only analyst: from artifact 04-designer-atom-80.125-designer-wiring-decision.md (13 transfer PR groups and allowed access rules) list every destination file path needed for stage-8 transfers, check which already exist in /tmp/opencode/kint-b24-lego/src, and produce the exact content for a follow-up allowlist update PR (bin/codesize-transfer-allowlist.txt lines) plus the matching transfer order.

## Allowed files
Read-only audit artifact 80.125, 80.78, 80.98; /tmp/opencode/kint-b24-lego/src directory listing and bin/codesize-transfer-allowlist.txt. Print report to stdout; do NOT create or edit files. No tests/network/secrets/GitHub.

## Contract
1) List 13 groups: PR number, destination class/file path, existing (yes/no) quoting ls/grep anchors, planned net lines.
2) Confirm total allowlist lines and that each path is under src/ matching product PHP glob.
3) State order of allowlist additions relative to transfer PRs (base allowlist requirement).
4) End with single line PASS or FAIL.

## Checks
Quoted anchors; complete destination list; PASS/FAIL.

## Prohibitions
No edits, no tests/network/secrets/GitHub.

## Fail condition
Missing destination or unverified existence.

## Roadmap
- [ ] Extract destinations from 80.125 and check existence
- [ ] Output allowlist content and transfer order
