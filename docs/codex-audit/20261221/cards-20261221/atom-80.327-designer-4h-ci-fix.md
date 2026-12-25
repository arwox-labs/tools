# Atom 80.327: fix 4h PHPStan unused-property and re-verify 4I/5A series

## Goal
Designer (read-only on code): PR #643 (DIFF 4H from 04-designer-atom-80.304) failed CI Gate PHPStan: `$pendingPaymentAttempts` written but never read (SyncEngine.php:69). On /tmp/opencode/kint-fresh at clean main 7e8be89 (verify HEAD), revise the three-diff series (4H, 4I, 5A from /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.304-designer-4h4i5a-diffs.md) so that DIFF 4H alone has zero unused properties/methods/variables and passes PHPStan/Gate: every new property must be read within 4H (behavior-preserving), or restructure minimally. Keep each diff <=80 changed lines, one file src/SyncEngine.php, sequential applicability. Output complete updated series in markers BEGIN DIFF 4H / END DIFF 4H, BEGIN DIFF 4I / END DIFF 4I, BEGIN DIFF 5A / END DIFF 5A; quote counts and anchors; verify `php -l` on simulated result. PASS/FAIL.

## Allowed files
Read-only /tmp/opencode/kint-fresh/** and artifacts in /root/workspaces/tools/docs/codex-audit/20261221/. Write only your report artifact. No edits, no tests, no network, no secrets.

## Contract
1) Identify exact PHPStan trigger and fix in DIFF 4H.
2) Complete updated applicable diffs for 4H, 4I, 5A; per-diff counts <=80; read/use proof for new members.
3) PASS only if 4H alone has no unused member and all three diffs apply sequentially.

## Checks
Counts, anchors, sequential applicability; PASS/FAIL.

## Prohibitions
No code edits, no tests, no network, no secrets.

## Fail condition
Unused member remains in 4H, >80 lines, inapplicable diff.

## Roadmap
- [ ] Fix 4H unused member and re-verify series
- [ ] Output updated DIFF 4H/4I/5A with counts
