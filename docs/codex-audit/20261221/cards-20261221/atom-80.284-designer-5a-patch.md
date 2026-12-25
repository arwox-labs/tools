# Atom 80.284: exact unified diff for atom 5a

## Goal
Designer (read-only on code): from /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.206-designer-5ad-interface.md (5a section lines 23-44), 06-analyst-atom-80.190-analyst-5a-5d-spec.md and /tmp/opencode/kint-fresh/src/SyncEngine.php (main 2a2c3d584e3792c9d5dd44d78abb568f971f1544), produce one exact complete unified diff for src/SyncEngine.php (<=80 changed lines) implementing 5a.1-5a.3: paymentEnumLabel(), queuePaymentProjection() with enumOnly, processPaymentsForBooking wiring; Store confirmation key payment-enum:v1:{dealId}:{rawurlencode(ref)}; no new public methods, no constructor change. Include: current line anchors, diff hunk(s) ready for patch, exact confirmation update points (grep pendingBatchStates/saveState), numstat estimate, and any part that cannot fit <=80 lines. PASS/FAIL.

## Allowed files
Read-only /tmp/opencode/kint-fresh/** and audit artifacts in /root/workspaces/tools/docs/codex-audit/20261221/. Write only your report artifact. No code edits, no tests, no network, no secrets.

## Contract
1) Quote anchors with real line numbers.
2) Full unified diff text applicable with git apply on main 2a2c3d5.
3) Count added/deleted lines; prove <=80 and 1 file; list remaining dependency 4h-4i gaps.
4) Last line PASS/FAIL.

## Checks
Applicable diff, exact anchors, <=80 arithmetic; PASS/FAIL.

## Prohibitions
No code edits, no tests, no network, no secrets.

## Fail condition
Missing anchors, non-applicable diff, >80 lines, vague plan.

## Roadmap
- [ ] Quote anchors and design minimal 5a patch
- [ ] Output applicable unified diff with counts
