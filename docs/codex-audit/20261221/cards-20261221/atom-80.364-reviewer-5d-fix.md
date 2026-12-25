# Atom 80.364: offline reviewer for fixed 5d PR #649 (fresh launch)

## Goal
Offline reviewer: review fixed 5d PR #649 using artifacts in /root/workspaces/tools/docs/codex-audit/20261221/: 09-integrator-atom-80.361*.md (tied check-runs, PR head f0e70f1e, base f98196cc, hashes, published diff ref), 07-builder-atom-80.360*.md (full builder diff, 79 lines), 10-reviewer-atom-80.271*.md (previous blockers), 04-designer-atom-80.206*.md, plus base ancestry proof: 09-integrator-atom-80.336*.md (4i merge), 09-integrator-atom-80.340*.md (5a PR #646 merge to main 59ffea95), 09-integrator-atom-80.294*.md (5b+5c PR #647 merge producing base f98196cc). Both prior blockers fixed in builder diff (STAGE_ID only when stage !== null and (creatingDeal or known booking status); stageForBooking inside try/catch preserving bookingStatusProjectionFailed/recordStatusRetry/warn). Hash note: builder block hash covers fenced text, integrator hash covers API diff; compare PR diff and builder diff by content. Verify criteria, <=80 lines one file, CI tied head == PR head success. Cite artifacts; omit duplicate full diff. End with exactly: REVIEW: sha=<head> verdict=PASS rc=0 or ...FAIL rc=1 reason=<code>.

## Allowed files
Read-only artifacts listed. No edits/network/tests/secrets.

## Contract
1) Quote PR number/head/base, check-run head_sha/conclusion, content equality result.
2) Verify both findings and ancestry chain (5a -> 5bc -> f98196cc).
3) Emit exact REVIEW line.

## Checks
Quoted evidence incl. ancestry and content equality; exact REVIEW line; PASS/FAIL.

## Prohibitions
No edits/network/tests/secrets.

## Fail condition
Malformed REVIEW, wrong sha, blocking defect.

## Roadmap
- [ ] Verify ancestry, diff content equality and both fixes
- [ ] Emit REVIEW line
