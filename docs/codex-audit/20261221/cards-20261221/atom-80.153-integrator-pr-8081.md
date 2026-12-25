# Atom 80.153: open PR for atom 80.81 fresh change

## Goal
Integrator: publish /tmp/opencode/kint-fresh/src/SyncEngine.php (atom 80.152/80.81, +4/-0 vs main 20daafaa) on new branch codex/80.81-booking-flush from main, open PR, wait CI, print immutable snapshot for offline §83 review. No merge, no local repo edits.

## Allowed files
GitHub repo arwoxbx24/kint-b24: create branch codex/80.81-booking-flush and PR to main; read /tmp/opencode/kint-fresh/src/SyncEngine.php and audit artifact 07-builder-atom-80.152*.md. No other branch/PR, no main tree edit, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record MAIN via gh api refs/heads/main == 20daafaa2e14486fd736c0399b96a11d3411b22e; create ref codex/80.81-booking-flush at MAIN (if exists and head!=MAIN stop).
2) Read fresh file bytes; verify `git -C /tmp/opencode/kint-fresh diff --numstat HEAD -- src/SyncEngine.php` equals `4 0`; sha256.
3) GET current file sha on branch (same as main) and PUT updated content base64 message "fix(sync): flush invoices before payments in syncBooking (80.81)".
4) Open PR title "fix(sync): flush invoices before payments in syncBooking (80.81)", body describing atom 80.81 (+4/-0, order invoices->flush/unconfirmed check->payments, php -l 0), no REVIEW line yet.
5) Wait `gh pr checks <n> --watch --interval 10`; require pass.
6) Verify compare MAIN...head has exactly 1 file src/SyncEngine.php, additions<=80; print PR number, head SHA, base SHA, CI check lines verbatim, local/remote sha256, `gh pr diff <n>`.

## Checks
CI pass verbatim; compare 1 file <=80 lines; hashes match; diff printed.

## Prohibitions
No merge, no PR body edit after open, no force push, no branch delete, no other files, no tests, no secrets.

## Fail condition
CI fail/timeout, extra file, >80 lines, hash mismatch, missing outputs.

## Roadmap
- [ ] Create branch, PUT file, open PR, verify compare
- [ ] Wait CI and print snapshot
