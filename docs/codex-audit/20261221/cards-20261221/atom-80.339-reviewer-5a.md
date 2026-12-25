# Atom 80.339: offline reviewer for 5a PR #646

## Goal
Offline reviewer: review 5a PR #646 using artifacts in /root/workspaces/tools/docs/codex-audit/20261221/: 09-integrator-atom-80.338*.md (tied check-runs), 07-builder-atom-80.337*.md, 04-designer-atom-80.327*.md, 04-designer-atom-80.206*.md, AND prior evidence that 4h and 4i are merged on main: 10-reviewer-atom-80.342*.md (4h PASS), 10-reviewer-atom-80.335*.md (4i PASS), 09-integrator-atom-80.344*.md (4h PR), 09-integrator-atom-80.334*.md (4i PR), 09-integrator-atom-80.336*.md (4i merge), 09-integrator-atom-80.345*.md (4h merge). The reason missing_4h_4i_evidence_on_main from the previous review is resolved by these artifacts: main SHA after both merges is 6128666635a3b97b28919d66760438a21d2bea9c. Verify payment enum delivery/retry semantics, confirmed state key, A->B->A safety, <=80 lines single file, CI tied head_sha == PR head and success.

## Allowed files
Read-only artifacts listed above. Print report; no edits/network/tests/secrets.

## Contract
1) Quote PR number/head/base, check-run head_sha/conclusion, hashes, full diff, and 4h/4i merge evidence with main SHA.
2) Verify semantics and no extra hunk.
3) Final line exactly: REVIEW: sha=<head> verdict=PASS rc=0 OR ...FAIL rc=1 reason.

## Checks
Quoted tied evidence incl. 4h/4i merges; exact REVIEW line; PASS/FAIL.

## Prohibitions
No edits/network/tests/secrets.

## Fail condition
Malformed REVIEW, wrong sha, or PASS with blocking defect.

## Roadmap
- [ ] Verify diff/CI and 4h/4i evidence with quoted sources
- [ ] Emit REVIEW line
