# Atom 80.208: reset fresh tree to current main and open 80.89 PR from saved files

## Goal
Integrator: (1) update /tmp/opencode/kint-fresh to GitHub main (after policy fix merge; verify origin/main != 298d4e3 and contains fixed check.sh line using `git show` check `grep -Fxq`); (2) publish saved 80.89 files /tmp/opencode/8089-saved/src/{SyncEngine.php,ProductRowWriter.php} (atoms 80.185) on new branch codex/80.89-transfer2 from that main via GitHub API (no git push), open PR, wait CI, capture tied check-runs. No merge.

## Allowed files
Local: /tmp/opencode/kint-fresh (reset), /tmp/opencode/8089-saved; GitHub arwoxbx24/kint-b24 branch codex/80.89-transfer2 and PR. No other trees/PRs, no secrets/tests.

## Contract
1) Record MAIN from `gh api repos/arwoxbx24/kint-b24/git/refs/heads/main`; verify != 298d4e3 and fixed check.sh present at MAIN (`git -C /tmp/opencode/kint-fresh fetch origin main && git show origin/main:bin/check.sh | grep -n 'grep -Fxq'`).
2) `git -C /tmp/opencode/kint-fresh reset --hard origin/main`; quote HEAD and clean status.
3) Create ref codex/80.89-transfer2 at MAIN; PUT both saved files base64 with message "refactor(sync): move productRowsSignature to ProductRowWriter (80.89)" (GET current sha via contents?ref=branch first); verify resulting PR diff numstat vs MAIN = SyncEngine +2/-16, ProductRowWriter +14/-0 (fetch main files and diff, or use compare API).
4) Open PR title "refactor(sync): move productRowsSignature to ProductRowWriter (80.89)" body with atoms/policy numbers; no REVIEW line.
5) `gh pr checks <n> --watch --interval 10` pass; capture tied check-runs jq projection; print PR number, head, base MAIN, checks, check-runs, hashes, full `gh pr diff <n>`. PASS/FAIL.

## Checks
CI pass + tied check-runs; 2 files exact counts; diff printed; PASS/FAIL.

## Prohibitions
No git commit/push, no merge/force/delete, no other files/tests/secrets.

## Fail condition
CI fail, counts mismatch, main unchanged (policy not merged), missing outputs.

## Roadmap
- [ ] Verify new main and reset fresh tree
- [ ] Publish saved 80.89 files, open PR, wait CI, print snapshot
