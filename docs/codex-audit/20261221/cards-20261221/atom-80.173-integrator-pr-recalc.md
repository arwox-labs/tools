# Atom 80.173: open PR for recalc marker atoms (80.87+80.88)

## Goal
Integrator: publish /tmp/opencode/kint-fresh/src/SyncEngine.php (atoms 80.87+80.88, expected <=80 changed lines vs main 0f3885f) on branch codex/80-recalc-marker, open PR to main, wait CI, capture check-runs tied to exact head. No merge.

## Allowed files
GitHub arwoxbx24/kint-b24 branch codex/80-recalc-marker and PR to main; read fresh file and artifacts 07-builder-atom-80.172*.md, 07-builder-atom-80.87-builder-outbox-recalc.md, 07-builder-atom-80.88-builder-syncpayments-recalc.md. No other branch/PR/main edit, no DB/PM2/Bitrix24, no secrets, no tests.

## Contract
1) Record MAIN via gh api refs/heads/main == 0f3885f020fb3ebec1b1aae3ed74f2b20907219c; create branch codex/80-recalc-marker at MAIN (if exists and head!=MAIN stop).
2) Verify fresh numstat vs HEAD <=80, 1 file; compute sha256.
3) PUT src/SyncEngine.php base64 message "fix(sync): billing recalc marker write and consume (80.87, 80.88)".
4) Open PR title "fix(sync): billing recalc marker write and consume (80.87, 80.88)", body listing atoms/checks, no REVIEW line yet.
5) Wait gh pr checks <n> --watch --interval 10; require pass.
6) Capture tied proof: gh api repos/arwoxbx24/kint-b24/commits/<head>/check-runs jq projection {total_count, check_runs:[{name,head_sha,status,conclusion,html_url}]}.
7) Verify compare MAIN...head exactly 1 file <=80; print PR number, head, base, checks, check-runs, hashes, full gh pr diff.

## Checks
CI pass + check-runs tied to exact head; 1 file <=80; hashes match; diff printed.

## Prohibitions
No merge, no force, no branch delete, no other files/tests/secrets.

## Fail condition
CI fail, extra file, >80 lines, mismatch, missing tied evidence.

## Roadmap
- [ ] Create branch, PUT file, open PR, verify compare
- [ ] Wait CI and print snapshot with tied check-runs
