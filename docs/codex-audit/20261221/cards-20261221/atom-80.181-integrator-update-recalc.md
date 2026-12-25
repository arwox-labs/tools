# Atom 80.181: update recalc PR branch with review fix (80.180)

## Goal
Integrator: on open PR from branch codex/80-recalc-marker (repo arwoxbx24/kint-b24, base main 0f3885f020fb3ebec1b1aae3ed74f2b20907219c), replace src/SyncEngine.php with corrected /tmp/opencode/kint-fresh/src/SyncEngine.php (atoms 80.87+80.88 + review fix 80.180). Wait CI, capture check-runs tied to new exact head. No merge.

## Allowed files
GitHub arwoxbx24/kint-b24 branch codex/80-recalc-marker and its open PR; read fresh file and artifacts 07-builder-atom-80.180*.md, 07-builder-atom-80.172*.md, 10-reviewer-atom-80.174*.md. No other branches/PRs, no DB/PM2/Bitrix24, no secrets, no tests.

## Contract
1) Locate PR via `gh pr list --repo arwoxbx24/kint-b24 --head codex/80-recalc-marker --state open --json number,headRefOid,baseRefOid`; verify base=0f3885f020fb3ebec1b1aae3ed74f2b20907219c.
2) Verify `git -C /tmp/opencode/kint-fresh diff --numstat HEAD -- src/SyncEngine.php` <=80 changed lines total and 1 file; sha256.
3) GET current file sha on branch; PUT updated backwards-compatible content base64 (message "fix(sync): save recalc marker after confirmed B24 success (80.87, 80.88, 80.180)"); record new head SHA.
4) `gh pr checks <n> --watch --interval 10` pass; then `gh api repos/arwoxbx24/kint-b24/commits/<newhead>/check-runs` jq `{total_count, check_runs:[.check_runs[]|{name,head_sha,status,conclusion,html_url}]}`.
5) Print PR number, NEW head SHA (and confirm != old head), base, checks, tied check-runs, local/remote sha256, full `gh pr diff <n>`; confirm diff shows marker saved only after B24 success.

## Checks
CI pass + check-runs tied to new head; numstat <=80; diff printed; PASS/FAIL.

## Prohibitions
No merge/force/delete, no other files/tests/secrets.

## Fail condition
CI fail, >80 lines, head unchanged, missing tied evidence.

## Roadmap
- [ ] PUT corrected SyncEngine.php and record new head
- [ ] Wait CI, capture tied check-runs, print snapshot
