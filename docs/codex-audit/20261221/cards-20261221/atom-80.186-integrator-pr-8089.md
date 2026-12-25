# Atom 80.186: open transfer PR for 80.89

## Goal
Integrator: publish /tmp/opencode/kint-fresh changes (atom 80.89: src/SyncEngine.php + src/ProductRowWriter.php) on branch codex/80.89-transfer from main 298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67, open PR to main, wait CI (includes bin/check.sh policy), capture check-runs tied to exact head. No merge.

## Allowed files
GitHub arwoxbx24/kint-b24 branch codex/80.89-transfer and PR to main; read fresh files and artifact 07-builder-atom-80.185*.md. No other branch/PR/main edit, no DB/PM2/Bitrix24, no secrets, no tests.

## Contract
1) Record MAIN via gh api refs/heads/main == 298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67; create branch codex/80.89-transfer at MAIN.
2) Verify numstat pair (engine +2/-16, dest +14/-0), 2 files, sha256 both; PUT both files base64 via contents API message "refactor(sync): move productRowsSignature to ProductRowWriter (80.89)".
3) Open PR title "refactor(sync): move productRowsSignature to ProductRowWriter (80.89)" listing atoms/checks/policy numbers; no REVIEW line yet.
4) `gh pr checks <n> --watch --interval 10` require pass; capture tied `check-runs` jq `{total_count,check_runs:[.check_runs[]|{name,head_sha,status,conclusion,html_url}]}`.
5) Verify compare MAIN...head exactly 2 files, allowlist base entry, <=800 each; print PR number, head, base, checks, check-runs, hashes, full `gh pr diff <n>`.

## Checks
CI pass + tied check-runs; compare 2 files; policy numbers; diff; PASS/FAIL.

## Prohibitions
No merge/force/delete, no other files/tests/secrets.

## Fail condition
CI fail, wrong file set, mismatch, missing tied evidence.

## Roadmap
- [ ] Create branch, PUT 2 files, open PR, verify compare
- [ ] Wait CI and print tied snapshot
