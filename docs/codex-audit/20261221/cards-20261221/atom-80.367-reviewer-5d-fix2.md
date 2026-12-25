# Atom 80.367: offline reviewer for PR #649 with embedded PR diff

## Goal
Offline reviewer: review PR #649 using artifacts in /root/workspaces/tools/docs/codex-audit/20261221/: 09-integrator-atom-80.366*.md (verbatim PR diff between markers + sha256), 09-integrator-atom-80.361*.md (CI tied check-runs head f0e70f1e), 07-builder-atom-80.360*.md (builder diff), 10-reviewer-atom-80.271*.md, 04-designer-atom-80.206*.md, 09-integrator-atom-80.340*.md, 09-integrator-atom-80.294*.md. Compare embedded PR diff content with builder diff content (normalize whitespace/hunk labels only); confirm head f0e70f1e, CI success tied, both 80.271 findings fixed (STAGE_ID null guard with creatingDeal/known status; stageForBooking inside try/catch preserving flags/retry/warn), <=80 lines one file, ancestry 5a->5bc->base. Cite artifacts; omit duplicate full diff. End with exactly: REVIEW: sha=<head> verdict=PASS rc=0 or ...FAIL rc=1 reason=<code>.

## Allowed files
Read-only artifacts listed. No edits/network/tests/secrets.

## Contract
1) Quote PR/head/base, check-run, content comparison result, numstat.
2) Verify fixes and base evidence.
3) Emit exact REVIEW line.

## Checks
Quoted evidence; exact REVIEW line; PASS/FAIL.

## Prohibitions
No edits/network/tests/secrets.

## Fail condition
Malformed REVIEW, wrong sha, blocking defect.

## Roadmap
- [ ] Compare embedded PR diff with builder diff
- [ ] Emit REVIEW line
