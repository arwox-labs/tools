# Atom 80.335: offline reviewer for 4i PR

## Goal
Offline reviewer: review 4i PR using artifacts 09-integrator-atom-80.334*.md (tied check-runs), 07-builder-atom-80.333*.md, 04-designer-atom-80.327*.md. Verify DIFF 4I semantics, <=80 lines single file, CI tied head_sha == PR head and success.

## Allowed files
Read-only artifacts in /root/workspaces/tools/docs/codex-audit/20261221/. No edits/network/tests/secrets.

## Contract
1) Quote PR number/head/base, check-run head_sha/conclusion, hashes, full diff. 2) Verify semantics and no extra hunk. 3) Final line exactly: REVIEW: sha=<head> verdict=PASS rc=0 OR ...FAIL rc=1 reason.

## Checks
Evidence quoted, PASS/FAIL on last line alone.

## Prohibitions
No force, no secrets, no tests, no other files/PRs.

## Fail condition
Contract not met or missing evidence.

## Roadmap
- [ ] Perform step
- [ ] Quote evidence and PASS/FAIL
