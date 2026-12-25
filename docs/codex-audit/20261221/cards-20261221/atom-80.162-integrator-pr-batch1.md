# Atom 80.162: open PR for functional batch1 (80.92+80.80+80.83)

## Goal
Integrator: publish /tmp/opencode/kint-fresh/src/SyncEngine.php (atoms 80.92+80.80+80.83, expected <=80 changed lines vs main f0961) on branch codex/80-functional-batch1, open PR to main, wait CI, and capture CI tied to exact head via check-runs. No merge, no local repo edits.

## Allowed files
GitHub arwoxbx24/kint-b24 branch codex/80-functional-batch1 and PR to main; read /tmp/opencode/kint-fresh/src/SyncEngine.php and audit artifact 07-builder-atom-80.161*.md. No other branch/PR/main edit, no DB/PM2/Bitrix24, no secrets, no tests.

## Contract
1) Record MAIN via gh api refs/heads/main == f0961bdfd10b5ed4150b316f3bf5e50b1cd1ab20; create branch codex/80-functional-batch1 at MAIN (if exists and head!=MAIN stop).
2) Verify fresh diff numstat vs HEAD <=80, 1 file; compute sha256.
3) PUT src/SyncEngine.php base64 message "fix(sync): aggregate acceptance, confirm rows, mapped refresh (80.80, 80.83, 80.92)".
4) Open PR title "fix(sync): aggregate acceptance, confirm rows, mapped refresh (80.80, 80.83, 80.92)", body listing atoms and checks, no REVIEW line yet.
5) Wait gh pr checks <n> --watch --interval 10; require pass.
6) Capture head SHA and tied CI proof: `gh api repos/arwoxbx24/kint-b24/commits/<head>/check-runs --jq '{total_count, check_runs:[.check_runs[]|{name,head_sha,status,conclusion,html_url}]}'`; confirm head_sha==head and all conclusions success.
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
